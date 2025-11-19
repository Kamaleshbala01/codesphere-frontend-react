import { useEffect, useRef } from "react";
import { toast } from "react-toastify";

export default function ClassAuditComponent({handleVoilation}) {
  const violationLock = useRef(false);

  // =======  HELPER: Prevent multiple alerts in a few seconds =======
  const triggerViolation = (msg) => {
    if (violationLock.current) return; // block spamming
    violationLock.current = true;
    console.log("🚨 VIOLATION:", msg);
    handleVoilation(msg);
    setTimeout(() => {
      violationLock.current = false;
    }, 3000);
  };

  // ========== 1️⃣ CLASS AUDIT  (your original code improved) ==========
  useEffect(() => {
    const allowedClasses = new Set([
      "monaco-colors",
      "enable-motion",
      "underline-links",
      "split-screen",
      "Toastify",
      "context-view",
      "monaco-aria-container",
      "monaco-alert",
      "monaco-status",
      "visible",
      "slider",
      "shadow",
    ]);

    function checkElementClasses(el) {
      if (el.closest(".split-screen")) return;

      el.classList.forEach((c) => {
        if (
          !allowedClasses.has(c) &&
          !c.startsWith("codesphere") &&
          !c.startsWith("monaco") &&
          !c.startsWith("Toastify") &&
          !c.startsWith("lucide")
        ) {
          triggerViolation(`Unknown Browser Extension Detected: ${c}`);
        }
      });
    }

    function runAudit() {
      console.log("🔍 Running periodic class audit...");
      document.querySelectorAll("*").forEach(checkElementClasses);
    }

    runAudit();
    const intervalId = setInterval(runAudit, 30 * 1000);

    return () => clearInterval(intervalId);
  }, []);

  // ========== 2️⃣ TAB SWITCH + WINDOW SWITCH + MOUSE EXIT ==========
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        triggerViolation("Tab Switch Detected");
      }
    };

    const handleBlur = () => {
      triggerViolation("Browser Window Lost Focus (Alt+Tab or Desktop Switch)");
    };

    const handleResize = () => {
      if (window.innerHeight < 300 || window.innerWidth < 300) {
        triggerViolation("Window Minimized or Hidden");
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return null;
}
