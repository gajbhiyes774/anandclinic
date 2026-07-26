import React from 'react';
import Icon from '@/components/ui/AppIcon';

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919503325744"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="whatsapp-float"
    >
      <Icon name="ChatBubbleLeftEllipsisIcon" size={26} className="text-white" variant="solid" />
    </a>
  );
}