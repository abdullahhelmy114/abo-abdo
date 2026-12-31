"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, MessageCircle, X } from "lucide-react";
import { useKitchen } from "@/context/KitchenContext";

interface WhatsAppConfirmModalProps {
  isOpen: boolean;
  message: string;
  whatsappUrl: string;
  onClose: () => void;
}

export function WhatsAppConfirmModal({
  isOpen,
  message,
  whatsappUrl,
  onClose,
}: WhatsAppConfirmModalProps) {
  const { t } = useKitchen();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission failure
    }
  };

  return (
    <div
      id="whatsapp-confirm-modal"
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-xs"
    >
      <div className="bg-surface border border-border-warm rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#25D366]/15 text-[#1da851] flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-olive">
                {t.cart.sentModal.title}
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                {t.cart.sentModal.desc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cart.sentModal.close}
            className="w-9 h-9 rounded-full bg-parchment text-ink flex items-center justify-center hover:bg-border-warm transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <pre className="whitespace-pre-wrap text-xs bg-parchment/80 border border-border-warm rounded-2xl p-4 max-h-60 overflow-y-auto text-ink font-sans leading-relaxed">
          {message}
        </pre>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="modal-open-whatsapp-link"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#1E8E45] hover:bg-[#177337] text-white font-extrabold text-sm shadow-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>{t.cart.sentModal.openWhatsappNow}</span>
          </a>

          <button
            type="button"
            id="modal-copy-order-btn"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-parchment hover:bg-border-warm text-ink font-bold text-sm transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-olive" />
                <span>{t.cart.sentModal.copied}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>{t.cart.sentModal.copyText}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
