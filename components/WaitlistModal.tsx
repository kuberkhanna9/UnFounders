'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import WaitlistForm from '@/components/WaitlistForm';
import WaitlistSuccess from '@/components/WaitlistSuccess';

type WaitlistModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);
  const [waitlistPosition, setWaitlistPosition] = useState<number | null>(null);

  const handleSuccess = (refNum: string, position: number) => {
    setReferenceNumber(refNum);
    setWaitlistPosition(position);
  };

  useEffect(() => {
    if (!isOpen) {
      setReferenceNumber(null);
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const closeModal = () => {
    setReferenceNumber(null);
    setWaitlistPosition(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 py-6"
          onClick={closeModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-y-hidden rounded-2xl border border-orange-400/30 bg-[#0d0d0d] p-6 shadow-[0_0_38px_rgba(255,106,0,0.16)] sm:p-8"
          >
            <button
              aria-label="Close waitlist modal"
              onClick={closeModal}
              className="absolute right-4 top-4 text-2xl leading-none text-white/70 transition hover:text-white"
              type="button"
            >
              ×
            </button>

            {referenceNumber && waitlistPosition ? (
              <WaitlistSuccess referenceNumber={referenceNumber} waitlistPosition={waitlistPosition} onClose={closeModal} />
            ) : (
              <>
                <h2 className="text-center text-2xl font-semibold tracking-tight text-white sm:text-3xl">Join the Unfounders Waitlist</h2>
                <p className="mt-2 text-center text-sm text-white/65 sm:text-base">Early access for the first builders.</p>
                <WaitlistForm onSuccess={handleSuccess} />
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
