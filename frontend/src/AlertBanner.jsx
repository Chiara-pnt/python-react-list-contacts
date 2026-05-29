import { useEffect } from "react";

function AlertBanner({ message, type = "success", onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className={`alert-banner ${type}`}>
      {message}
    </div>
  );
}

export default AlertBanner;