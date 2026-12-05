import React, { useState } from 'react';
import { Target } from 'lucide-react';

import Button from '@/components/ui/Button';
import InputField from '@/components/ui/InputField';

import useErrorModal from '@/hooks/useErrorModal';
import useModal from '@/hooks/useModal';

import { logger } from '@/lib/logger';
import * as inboxItemApi from '@/lib/api-client/inbox';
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
    <section className='card'>
      <form className='flex flex-col gap-y-2 lg:gap-y-4' onSubmit={handleSubmit}>
        <div className='flex justify-between'>
          {/* Top Left Section */}
          <div className='grid grid-cols-[auto_1fr] items-center gap-x-2'>
            <Target className='icon row-span-2' />
            <h2>Quick capture</h2>
            <span className='col-start-2 text-xs truncate'>
              Jot it down now, sort it out later.
            </span>
          </div>
          <div>
            <Button label='Capture' type='submit' disabled={isSubmitting || !value.trim()} />
          </div>
        </div>
        <div className='w-full'>
          <InputField
            id='quick-capture'
            name='quickCapture'
            label='Quick capture'
            hideLabel
            type='text'
            placeholder="What's on your mind?"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required={false}
          />
        </div>
      </form>
    </section>
  );
}
