import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import { MetaHelmet } from "@/components/MetaHelmet";

export default function ApplicationWizard() {
  const navigate = useNavigate();
  const { tenant } = useAppSelector((state) => state.tenant);

  return (
    <>
      <MetaHelmet
        title={`Apply for a Loan - ${tenant?.name || "Mortgage"}`}
        description="Start your mortgage application"
      />
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold mb-4">Apply for a Loan</h1>
            <p className="text-muted-foreground">
              Complete your mortgage application in simple steps
            </p>
          </motion.div>

          <Card className="p-6">
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold mb-4">
                Application Wizard Coming Soon
              </h2>
              <p className="text-muted-foreground mb-6">
                This feature is currently under development
              </p>
              <Button onClick={() => navigate("/")}>Back to Home</Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
