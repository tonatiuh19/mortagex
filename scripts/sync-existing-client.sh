#!/bin/bash

# ============================================
# Sync Existing Client from Base Repository
# ============================================
# This script pulls all files from the base
# mortagex repository into an existing client
# repository while preserving client-specific
# customizations.
#
# Usage:
#   ./scripts/sync-existing-client.sh [--force]
#
# Options:
#   --force    Force sync, discarding local changes
# ============================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

print_success() { echo -e "${GREEN}✓${NC} $1"; }
print_error() { echo -e "${RED}✗${NC} $1"; }
print_info() { echo -e "${BLUE}ℹ${NC} $1"; }
print_warning() { echo -e "${YELLOW}⚠${NC} $1"; }
print_step() { echo -e "\n${BLUE}==>${NC} $1"; }

# Check if we're in a git repository
if ! git rev-parse --git-dir > /dev/null 2>&1; then
    print_error "Not in a git repository"
    exit 1
fi

# Base repository URL
BASE_REPO="https://github.com/tonatiuh19/mortagex.git"
FORCE_SYNC=false

# Check for --force flag
if [[ "$1" == "--force" ]]; then
    FORCE_SYNC=true
    print_warning "Force sync enabled - local changes will be discarded"
fi

print_step "Syncing from base repository: mortagex"
echo ""

# Step 1: Check/Add upstream remote
print_step "Step 1: Setting up upstream remote"
if git remote | grep -q "^upstream$"; then
    print_info "Upstream remote already exists"
    CURRENT_UPSTREAM=$(git remote get-url upstream)
    if [[ "$CURRENT_UPSTREAM" != "$BASE_REPO" ]]; then
        print_warning "Upstream URL doesn't match. Updating..."
        git remote set-url upstream "$BASE_REPO"
        print_success "Updated upstream URL"
    fi
else
    print_info "Adding upstream remote..."
    git remote add upstream "$BASE_REPO"
    print_success "Added upstream remote"
fi

# Step 2: Backup client-specific files
print_step "Step 2: Backing up client-specific files"
BACKUP_DIR=".backup-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP_DIR"

# Files to preserve
CLIENT_FILES=(
    ".env"
    ".env.local"
    "CLIENT_README.md"
    "vercel.json"
    "client/pages/Index.tsx"
    "client/pages/Home.tsx"
    "client/components/layout/MortagexHeader.tsx"
    "client/components/layout/Footer.tsx"
    "public/"
)

for file in "${CLIENT_FILES[@]}"; do
    if [[ -f "$file" ]] || [[ -d "$file" ]]; then
        cp -r "$file" "$BACKUP_DIR/" 2>/dev/null || true
        print_info "Backed up: $file"
    fi
done

print_success "Client files backed up to $BACKUP_DIR"

# Step 3: Fetch from upstream
print_step "Step 3: Fetching latest from base repository"
git fetch upstream
print_success "Fetched latest changes"

# Step 4: Check for local changes
print_step "Step 4: Checking for local changes"
if git diff-index --quiet HEAD --; then
    print_success "No local changes detected"
else
    if [[ "$FORCE_SYNC" == true ]]; then
        print_warning "Discarding local changes (force mode)"
        git reset --hard HEAD
    else
        print_warning "Local changes detected!"
        echo ""
        print_info "You have uncommitted changes. Options:"
        echo "  1. Commit your changes: git add . && git commit -m 'Save local changes'"
        echo "  2. Stash your changes: git stash"
        echo "  3. Run with --force to discard: ./scripts/sync-existing-client.sh --force"
        echo ""
        read -p "Continue anyway? (y/n) " -n 1 -r
        echo ""
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            print_error "Aborted by user"
            exit 1
        fi
    fi
fi

# Step 5: Sync from upstream
print_step "Step 5: Syncing files from base repository"
if [[ "$FORCE_SYNC" == true ]]; then
    print_info "Force syncing (this will override local changes)..."
    git reset --hard upstream/main
    print_success "Force sync complete"
else
    print_info "Merging changes from base repository..."
    if git merge upstream/main --no-edit; then
        print_success "Merge successful"
    else
        print_error "Merge conflicts detected!"
        echo ""
        print_info "Resolve conflicts manually:"
        echo "  1. Edit conflicting files"
        echo "  2. git add <file>"
        echo "  3. git commit"
        echo ""
        print_info "Or abort merge: git merge --abort"
        exit 1
    fi
fi

# Step 6: Restore client-specific files
print_step "Step 6: Restoring client-specific files"
for file in "${CLIENT_FILES[@]}"; do
    if [[ -f "$BACKUP_DIR/$file" ]]; then
        cp "$BACKUP_DIR/$file" "$file"
        print_success "Restored: $file"
    elif [[ -d "$BACKUP_DIR/$file" ]]; then
        cp -r "$BACKUP_DIR/$file" "$file"
        print_success "Restored: $file"
    fi
done

# Step 7: Clean up backup
if [[ -d "$BACKUP_DIR" ]]; then
    rm -rf "$BACKUP_DIR"
    print_info "Removed backup directory"
fi

# Step 8: Summary
print_step "✨ Sync complete!"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
print_success "All files synced from base repository"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. Review changes:"
echo "   ${BLUE}git log --oneline -10${NC}"
echo "   ${BLUE}git diff HEAD~1${NC}"
echo ""
echo "2. Test locally:"
echo "   ${BLUE}npm install${NC}"
echo "   ${BLUE}npm run dev${NC}"
echo ""
echo "3. Push to deploy:"
echo "   ${BLUE}git push origin main${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Show what changed
echo ""
print_info "Files changed in this sync:"
git diff --name-status HEAD~1 HEAD | head -20
TOTAL_CHANGES=$(git diff --name-status HEAD~1 HEAD | wc -l)
if [[ $TOTAL_CHANGES -gt 20 ]]; then
    echo "... and $((TOTAL_CHANGES - 20)) more files"
fi

echo ""
print_success "Sync complete! 🎉"
echo ""
