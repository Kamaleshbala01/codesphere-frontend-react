import { useEffect, useRef } from "react";
import { toast } from "react-toastify";

export default function ClassAuditComponent({handleVoilation}) {
  const violationLock = useRef(false);

  const triggerViolation = (type,msg) => {
    if (violationLock.current) return;
    violationLock.current = true;
    console.log("🚨 VIOLATION:", msg);
    handleVoilation(type,msg);
    setTimeout(() => {
      violationLock.current = false;
    }, 3000);
  };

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
          triggerViolation("AI_DETECTION",`Unknown Browser Extension Detected: ${c}`);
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


  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        triggerViolation("TAB_SWITCH","Tab Switch Detected");
      }
    };

    const handleBlur = () => {
      triggerViolation("TAB_SWITCH","Browser Window Lost Focus (Alt+Tab or Desktop Switch)");
    };

    const handleResize = () => {
      if (window.innerHeight < 300 || window.innerWidth < 300) {
        triggerViolation("FULL_SCREEN_EXIT","Window Minimized or Hidden");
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
