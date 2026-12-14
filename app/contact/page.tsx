'use client';

import { useRouter } from 'next/navigation';
import { ContactFormModal } from '@/components/ContactFormModal';

export default function ContactPage() {
  const router = useRouter();

  const handleClose = () => {
    if (window.history.length > 1) {
      router.back();
    } else if (document.referrer) {
      window.location.href = document.referrer;
    } else {
      router.push('/');
    }
  };

  return (
    <ContactFormModal
      isOpen={true}
      onClose={handleClose}
      isPage={true}
    />
  );
}