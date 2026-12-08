import React from 'react';
import {
  Download,
  ExternalLink,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';

interface PWAInstallModalProps {
  open: boolean;
  onClose: () => void;
  isIOS: boolean;
  isInAppBrowser: boolean;
  isInstallable: boolean;
  onInstallAndroid: () => Promise<boolean>;
}

export const PWAInstallModal: React.FC<PWAInstallModalProps> = ({
  open,
  onClose,
  isIOS,
  isInAppBrowser,
  isInstallable,
  onInstallAndroid,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{y: '100%', opacity: 0.6}}
            animate={{y: 0, opacity: 1}}
            exit={{y: '100%', opacity: 0}}
            transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-3xl border border-[#F5ECD9]/15 bg-[#1D1815] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-[#F5ECD9] shadow-2xl sm:rounded-3xl"
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#F5ECD9]/20 sm:hidden" />

            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="Icono Pizza Nostra"
                  className="h-12 w-12 rounded-2xl border border-[#F5ECD9]/20 object-cover"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F5ECD9]">
                    Instalar Pizza Nostra
                  </h3>
                  <p className="text-xs text-[#F5ECD9]/65">
                    Acceso directo en tu pantalla de inicio
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar guía de instalación"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#F5ECD9]/70 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isInstallable && !isIOS ? (
              <div className="mt-5 space-y-4">
                <p className="text-sm leading-relaxed text-[#F5ECD9]/80">
                  Instala la app en tu celular con un solo toque para ver la
                  carta incluso sin conexión y pedir más rápido por WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    const accepted = await onInstallAndroid();
                    if (accepted) onClose();
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#F27A1A] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#F27A1A]/25 transition active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" />
                  Instalar en mi celular
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {isInAppBrowser && (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-[#F27A1A]/35 bg-[#F27A1A]/15 p-3 text-xs text-[#F5ECD9]">
                    <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#F27A1A]" />
                    <p>
                      Si abriste el QR desde WhatsApp, Instagram o un lector QR,
                      toca el menú y elige{' '}
                      <strong>
                        {isIOS ? 'Abrir en Safari' : 'Abrir en Chrome'}
                      </strong>{' '}
                      para poder instalar la app.
                    </p>
                  </div>
                )}

                <p className="text-sm leading-relaxed text-[#F5ECD9]/80">
                  {isIOS
                    ? 'En iPhone o iPad, instala Pizza Nostra en 2 pasos:'
                    : 'Instala Pizza Nostra en tu Android en 2 pasos:'}
                </p>

                <div className="space-y-2.5 rounded-2xl border border-[#F5ECD9]/10 bg-black/25 p-4 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1F4D2B] text-[#F5ECD9]">
                      {isIOS ? (
                        <Share className="h-4 w-4" />
                      ) : (
                        <Smartphone className="h-4 w-4" />
                      )}
                    </span>
                    <p className="text-[#F5ECD9]/90">
                      {isIOS ? (
                        <>
                          1. Toca el botón{' '}
                          <strong className="text-white">Compartir</strong> en la
                          barra de Safari.
                        </>
                      ) : (
                        <>
                          1. Toca el menú <strong className="text-white">⋮</strong>{' '}
                          arriba a la derecha en Chrome.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#8B1E1E] text-[#F5ECD9]">
                      <PlusSquare className="h-4 w-4" />
                    </span>
                    <p className="text-[#F5ECD9]/90">
                      2. Elige{' '}
                      <strong className="text-white">
                        {isIOS
                          ? 'Agregar a inicio'
                          : 'Instalar aplicación / Agregar a pantalla principal'}
                      </strong>
                      .
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-2xl border border-[#F5ECD9]/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#F5ECD9] transition hover:bg-white/10"
                >
                  Entendido
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
