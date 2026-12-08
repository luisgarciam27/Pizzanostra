import React, {useEffect, useState} from 'react';
import {Check, Copy, Download, QrCode, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import QRCode from 'qrcode';

interface QRCodeModalProps {
  open: boolean;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({open, onClose}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const targetUrl =
    typeof window !== 'undefined' ? window.location.origin : '';

  useEffect(() => {
    if (!open || !targetUrl) return;
    let active = true;

    QRCode.toDataURL(targetUrl, {
      width: 512,
      margin: 2,
      color: {
        dark: '#1F4D2B',
        light: '#FAF5EB',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [open, targetUrl]);

  const handleCopyUrl = async () => {
    if (!targetUrl) return;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            initial={{y: '100%', opacity: 0.6}}
            animate={{y: 0, opacity: 1}}
            exit={{y: '100%', opacity: 0}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-t-3xl border border-[#F5ECD9]/15 bg-[#1D1815] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-[#F5ECD9] shadow-2xl sm:rounded-3xl"
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#F5ECD9]/20 sm:hidden" />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-left">
                <QrCode className="h-5 w-5 text-[#F27A1A]" />
                <h3 className="font-display text-lg font-bold">
                  QR del Catálogo
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar código QR"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#F5ECD9]/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-1 text-left text-xs text-[#F5ECD9]/70">
              Escanea desde cualquier celular para ver la carta e instalar la
              app Pizza Nostra.
            </p>

            <div className="mx-auto mt-5 flex aspect-square w-60 items-center justify-center overflow-hidden rounded-3xl border-4 border-[#F5ECD9] bg-[#FAF5EB] p-2 shadow-xl">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Código QR del catálogo Pizza Nostra"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="h-full w-full animate-pulse rounded-2xl bg-stone-200" />
              )}
            </div>

            <p className="mt-3 truncate rounded-xl bg-black/30 px-3 py-2 text-[11px] font-medium text-[#F5ECD9]/80">
              {targetUrl}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl border border-[#F5ECD9]/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-[#F5ECD9] transition hover:bg-white/10 active:scale-95"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copiar enlace</span>
                  </>
                )}
              </button>

              {qrDataUrl && (
                <a
                  href={qrDataUrl}
                  download="qr-pizza-nostra.png"
                  className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-2xl bg-[#F27A1A] px-3 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#F27A1A]/20 transition hover:bg-[#e16b0e] active:scale-95"
                >
                  <Download className="h-4 w-4" />
                  <span>Descargar QR</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
