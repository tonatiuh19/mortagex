#!/bin/bash

# ============================================
# Create New Client Repository Script
# ============================================
# This script creates a new client repository
# from the mortagex base repository.
#
# Usage:
#   ./scripts/create-client.sh <client-slug> "<Client Name>" [github-org]
#
# Example:
#   ./scripts/create-client.sh client1 "Encore Mortgage"
#   ./scripts/create-client.sh client2 "The Mortgage Professionals" myorg
# ============================================

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Functions
print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_step() {
    echo -e "\n${BLUE}==>${NC} $1"
}

# Check arguments
if [ -z "$1" ] || [ -z "$2" ]; then
    print_error "Missing required arguments"
    echo ""
    echo "Usage: $0 <client-slug> \"<Client Name>\" [github-org]"
    echo ""
    echo "Arguments:"
    echo "  client-slug   : URL-friendly identifier (e.g., encore, client1)"
    echo "  Client Name   : Display name (e.g., \"Encore Mortgage\")"
    echo "  github-org    : GitHub organization (optional, defaults to your username)"
    echo ""
    echo "Example:"
    echo "  $0 encore \"Encore Mortgage\""
    echo "  $0 client1 \"The Mortgage Professionals\" myorg"
    exit 1
fi

CLIENT_SLUG=$1
CLIENT_NAME=$2
GITHUB_ORG=${3:-"tonatiuh19"}
CLIENT_DIR="../${CLIENT_SLUG}"
GITHUB_REPO="${GITHUB_ORG}/${CLIENT_SLUG}"
BASE_REPO="https://github.com/tonatiuh19/mortagex.git"

print_step "Creating new client repository: ${CLIENT_SLUG}"
print_info "Client Name: ${CLIENT_NAME}"
print_info "GitHub Repo: ${GITHUB_REPO}"
print_info "Directory: ${CLIENT_DIR}"
echo ""

# Confirm
read -p "Continue? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    print_error "Aborted"
    exit 1
fi

# Step 1: Clone base repository
print_step "Step 1: Cloning base repository"
if [ -d "$CLIENT_DIR" ]; then
    print_error "Directory ${CLIENT_DIR} already exists"
    exit 1
fi

git clone . "$CLIENT_DIR"
cd "$CLIENT_DIR"
print_success "Base repository cloned"

# Step 2: Set up git remotes
print_step "Step 2: Setting up git remotes"
git remote rename origin upstream
print_success "Renamed origin → upstream (tracks base repo)"

# Step 3: Create GitHub repository (if gh CLI is available)
print_step "Step 3: Creating GitHub repository"
if command -v gh &> /dev/null; then
    print_info "Using GitHub CLI to create repository..."
    gh repo create "$GITHUB_REPO" --private --source=. --remote=origin --push
    print_success "GitHub repository created: https://github.com/${GITHUB_REPO}"
else
    print_warning "GitHub CLI (gh) not found. Skipping automatic repo creation."
    print_info "Please create repository manually at: https://github.com/new"
    print_info "Repository name: ${CLIENT_SLUG}"
    echo ""
    read -p "Press enter after creating the GitHub repository..."
    echo ""
    read -p "Enter the GitHub repository URL: " REPO_URL
    git remote add origin "$REPO_URL"
    git push -u origin main
    print_success "Repository linked and pushed"
fi

# Step 4: Create client-specific .env file
print_step "Step 4: Creating client environment file"
cat > .env << EOF
# ${CLIENT_NAME} - Environment Variables
# Generated on $(date)

# ============================================
# Database Configuration
# ============================================
DB_HOST=your-database-host
DB_USER=your-database-user
DB_PASSWORD=your-database-password
DB_NAME=${CLIENT_SLUG}_mortagex
DB_PORT=3306

# ============================================
# JWT Secret (Generate a unique secret)
# ============================================
JWT_SECRET=$(openssl rand -base64 32)

# ============================================
# Email Configuration
# ============================================
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=noreply@${CLIENT_SLUG}.com
SMTP_PASSWORD=your-smtp-password

# ============================================
# Client Configuration
# ============================================
CLIENT_SLUG=${CLIENT_SLUG}
CLIENT_NAME=${CLIENT_NAME}

# ============================================
# Vercel Configuration
# ============================================
NODE_ENV=production
EOF

print_success "Environment file created: .env"
print_warning "⚠️  Update .env with actual database and SMTP credentials"

# Step 5: Create client-specific README
print_step "Step 5: Creating client README"
cat > CLIENT_README.md << EOF
# ${CLIENT_NAME} - Mortgage CRM

This is a white-label instance of the Mortagex platform for **${CLIENT_NAME}**.

## 🔗 Links

- **Production**: https://${CLIENT_SLUG}.com
- **Base Repository**: https://github.com/tonatiuh19/mortagex
- **Client Repository**: https://github.com/${GITHUB_REPO}

## 🚀 Deployment

This repository is automatically deployed to Vercel when changes are pushed to \`main\`.

### Vercel Project
- Project Name: \`${CLIENT_SLUG}\`
- Production Domain: \`${CLIENT_SLUG}.com\`

## 🔄 Syncing from Base Repository

This repository tracks the base mortagex repository. To sync updates:

\`\`\`bash
# Fetch latest changes from base
git fetch upstream

# Merge changes from base
git merge upstream/main

# Resolve any conflicts (if any)
# Review changes, especially in .env and database/migrations/

# Push to trigger deployment
git push origin main
\`\`\`

### Automated Sync

GitHub Actions workflow runs automatically to sync changes from base:
- **Trigger**: Manual or scheduled (daily at 2 AM)
- **Workflow**: .github/workflows/sync-from-base.yml

Go to **Actions → Sync from Base Repository → Run workflow**

## ⚙️ Configuration

### Environment Variables

Update \`.env\` with client-specific values:
- Database credentials
- SMTP settings
- JWT secret (already generated)

### Database Setup

1. Create database: \`${CLIENT_SLUG}_mortagex\`
2. Run migrations:
   \`\`\`bash
   # Apply schema
   mysql -u user -p ${CLIENT_SLUG}_mortagex < database/schema.sql
   
   # Apply migrations
   mysql -u user -p ${CLIENT_SLUG}_mortagex < database/migrations/*.sql
   \`\`\`

3. Add tenant record:
   \`\`\`sql
   INSERT INTO tenants (slug, name, is_default, status)
   VALUES ('${CLIENT_SLUG}', '${CLIENT_NAME}', 1, 'active');
   \`\`\`

### Vercel Setup

1. Import repository to Vercel
2. Set environment variables from \`.env\`
3. Deploy
4. Add custom domain: \`${CLIENT_SLUG}.com\`

## 📝 Customization

### What to Customize
- \`.env\` - Environment variables
- Database tenant record - Branding, colors, logo
- Custom domain in Vercel

### What NOT to Change
- Core application code (synced from base)
- Keep changes minimal to make syncing easier

## 🐛 Troubleshooting

### Sync Conflicts
If merge conflicts occur during sync:
1. Review conflicting files
2. Keep client-specific values in \`.env\`
3. Accept base changes for application code
4. Test locally before pushing

### Build Failures
- Check Vercel build logs
- Verify environment variables are set
- Test build locally: \`npm run build\`

## 📞 Support

For issues or questions:
- Base platform issues → Report in mortagex repository
- Client-specific issues → Contact your account manager
EOF

print_success "Client README created: CLIENT_README.md"

# Step 6: Update package.json with client name
print_step "Step 6: Updating package.json"
if command -v jq &> /dev/null; then
    jq ".name = \"${CLIENT_SLUG}\"" package.json > package.json.tmp && mv package.json.tmp package.json
    print_success "package.json updated"
else
    print_warning "jq not found. Please manually update package.json name to '${CLIENT_SLUG}'"
fi

# Step 7: Create initial commit
print_step "Step 7: Creating initial client commit"
git add .env CLIENT_README.md package.json
git commit -m "feat: Initialize ${CLIENT_NAME} client repository

- Add client-specific environment variables
- Create client README
- Update package.json name
- Ready for deployment" || true

git push origin main 2>/dev/null || print_warning "Push failed. Repository may need to be created first."

print_success "Initial commit created"

# Step 8: Summary and next steps
print_step "✨ Client repository created successfully!"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
print_success "Repository: https://github.com/${GITHUB_REPO}"
print_success "Directory: ${CLIENT_DIR}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. Update environment variables:"
echo "   ${BLUE}cd ${CLIENT_DIR}${NC}"
echo "   ${BLUE}nano .env${NC}"
echo ""
echo "2. Set up database:"
echo "   - Create database: ${CLIENT_SLUG}_mortagex"
echo "   - Run migrations"
echo "   - Add tenant record"
echo ""
echo "3. Deploy to Vercel:"
echo "   ${BLUE}vercel --prod${NC}"
echo "   Or import repository at: https://vercel.com/new"
echo ""
echo "4. Configure custom domain in Vercel:"
echo "   Settings → Domains → Add ${CLIENT_SLUG}.com"
echo ""
echo "5. Test deployment:"
echo "   Open: https://${CLIENT_SLUG}.vercel.app"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
print_success "Setup complete! 🎉"
echo ""
