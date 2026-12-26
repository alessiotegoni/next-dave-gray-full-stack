"use client";

import { motion, AnimatePresence } from "framer-motion";
import { UserX, AlertCircle } from "lucide-react";
import BackButton from "@/components/BackButton";
import { usePathname } from "next/navigation";
import { toCapitalizedSingular } from "@/lib/utils";

type Props = {
  title?: string;
  description?: string;
  feature?: string;
};

export default function FeaturesNotFoundCard({
  title,
  description,
  feature,
}: Props) {
  const pathname = usePathname();

  feature = feature || toCapitalizedSingular(pathname.split("/")[1]);
  description =
    description ||
    `We couldn't locate the ${feature.toLowerCase()} you're looking for.
            They may have been removed or the ID might be incorrect.`;
  title = title || `${feature} Not Found`;

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-background rounded-3xl shadow-xl overflow-hidden border border-border"
      >
        <div className="p-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <UserX className="w-14 h-14 text-destructive" />
          </motion.div>
          <h1 className="text-3xl font-bold text-center text-foreground mb-4">
            {title}
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            {description}
          </p>
          <div className="flex justify-center">
            <BackButton title="Go Back" />
          </div>
        </div>
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-muted"
          >
            <div className="p-6 border-t border-border">
              <div className="flex items-center justify-center text-muted-foreground">
                <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                <p className="text-sm">
                  Need help? Contact our support team at{" "}
                  <a
                    href="mailto:support@example.com"
                    className="font-medium hover:underline text-primary"
                  >
                    support@example.com
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
