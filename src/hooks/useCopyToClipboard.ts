import { useState } from "react";
import { toast } from "react-toastify";

export function useCopyToClipboard() {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const copy = async (text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      toast.success("Copied to clipboard! 🚀");
      setTimeout(() => setIsCopied(false), 2000); // reset after 2 sec
    } catch (error) {
      console.error("Failed to copy: ", error);
      setIsCopied(false);
      toast.error("Failed to copy 😢");
    }
  };

  return { copy, isCopied };
}
