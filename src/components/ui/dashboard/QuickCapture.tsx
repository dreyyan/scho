import React, { useState } from 'react';
import { Target } from 'lucide-react';

import useErrorModal from '@/hooks/useErrorModal';
import useModal from '@/hooks/useModal';

import InputField from '../InputField';
import Button from '../Button';

import * as inboxItemApi from '@/lib/api-client/inbox';
import { logger } from '@/lib/logger';
import { InboxItemFormData } from '@/types/inbox';

interface QuickCaptureProps {
  onCapture?: () => void;
}

export default function QuickCapture({ onCapture }: QuickCaptureProps) {
  const { openModal, closeModal } = useModal();
  const showErrorModal = useErrorModal();

  const [value, setValue] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleQuickCapture = async (data: InboxItemFormData) => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      await inboxItemApi.createInboxItem(data);
      setValue('');
      onCapture?.();

      openModal({
        variant: 'success',
        title: 'Inbox item created',
        description: 'The inbox item has been successfully created!',
        primaryAction: {
          label: 'Got it',
          type: 'button',
          onClick: () => closeModal(),
        },
      });
    } catch (err: unknown) {
      logger.error('Failed to add inbox item: ', err);
      showErrorModal('Failed to add inbox item', err, () => handleQuickCapture(data));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleQuickCapture({ content: value });
  };

  return (
    <div className='flex gap-x-3 p-6 space-y-1 w-full text-gray-600 bg-gray-100 border border-gray-300 rounded-lg'>
      <Target size={24} />
      <form className='w-full' onSubmit={handleSubmit}>
        <div className='flex flex-1 justify-between'>
          <div className='flex flex-col'>
            <span className='font-bold'>Quick Capture</span>
            <span className='text-xs'>Jot it down now, sort it out later.</span>
          </div>
          <div>
            <Button label='Capture' type='submit' disabled={isSubmitting || !value.trim()} />
          </div>
        </div>
        <div className='w-full'>
          <InputField
            id='quick-capture'
            name='quickCapture'
            type='text'
            placeholder="What's on your mind?"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required={false}
          />
        </div>
      </form>
    </div>
  );
}
