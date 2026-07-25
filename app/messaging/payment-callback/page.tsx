'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import ToolLayout from '@/components/tool-layout';
import ProtectedRoute from '@/components/protected-route';
import { checkPaymentStatus } from '@/lib/api';

type PaymentStatus = 'loading' | 'success' | 'failed' | 'pending' | 'error';

export default function PaymentCallbackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [status, setStatus] = useState<PaymentStatus>('loading');
  const [statusMessage, setStatusMessage] = useState('Verifying your payment...');
  const [customerRef, setCustomerRef] = useState('');
  const [campaignName, setCampaignName] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const verifyPayment = useCallback(async (ref: string, token: string) => {
    try {
      const result = await checkPaymentStatus(token, ref);

      if (result.status === 'SUCCESS' || result.status === 'CONFIRMED') {
        setStatus('success');
        setStatusMessage('Payment confirmed! Your campaign is being sent.');
        // Store campaign data from localStorage to trigger send
        const pendingCampaign = localStorage.getItem('pendingCampaign');
        if (pendingCampaign) {
          const campaignData = JSON.parse(pendingCampaign);
          setCampaignName(campaignData.name || 'Campaign');
          // Trigger campaign send
          try {
            const { sendMessage } = await import('@/lib/api');
            const activeChannels = Object.entries(campaignData.channels || {}).filter(([, v]) => v).map(([k]) => k.toUpperCase());
            const fileLink = campaignData.fileUrl ? `\n\nDownload file: ${campaignData.fileUrl}` : '';
            await sendMessage(token, {
              name: campaignData.name,
              emailSubject: campaignData.emailSubject,
              emailMessage: (campaignData.emailMessage || '') + fileLink,
              smsMessage: campaignData.smsMessage,
              whatsappMessage: campaignData.whatsappMessage,
              contacts: campaignData.contacts || [],
              channels: activeChannels,
              cost: (campaignData.contacts || []).length * 20,
            });
            localStorage.removeItem('pendingCampaign');
          } catch {
            // Campaign send failed but payment was successful
          }
        }
        return true;
      }

      if (result.status === 'FAILED' || result.status === 'CANCELLED') {
        setStatus('failed');
        setStatusMessage('Payment was not completed. Please try again.');
        return true;
      }

      // Still pending — continue polling
      return false;
    } catch {
      return false;
    }
  }, []);

  useEffect(() => {
    const ref = searchParams.get('customerRef') || searchParams.get('reference') || searchParams.get('ref') || '';
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('pendingCampaignName') || '';

    setCustomerRef(ref);
    setCampaignName(name);

    if (!ref) {
      setStatus('error');
      setStatusMessage('No payment reference found. Please try again.');
      return;
    }

    if (!token) {
      setStatus('error');
      setStatusMessage('Session expired. Please log in again.');
      return;
    }

    let pollCount = 0;
    const maxPolls = 30;
    const pollInterval = 2000;

    const poll = async () => {
      pollCount++;
      setRetryCount(pollCount);

      const done = await verifyPayment(ref, token);
      if (done || pollCount >= maxPolls) {
        if (pollCount >= maxPolls && !done) {
          setStatus('pending');
          setStatusMessage('Payment verification is taking longer. You can check back later.');
        }
        return;
      }

      setTimeout(poll, pollInterval);
    };

    poll();
  }, [searchParams, verifyPayment]);

  const getStatusIcon = () => {
    switch (status) {
      case 'success':
        return (
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
      case 'failed':
        return (
          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        );
      case 'error':
        return (
          <div className="w-20 h-20 rounded-full bg-amber-100 flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="w-20 h-20 mx-auto flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-[#C1027D] border-t-transparent rounded-full animate-spin" />
          </div>
        );
    }
  };

  return (
    <ToolLayout navItems={[]} title="Payment Status">
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-[#FFF5F9] via-white to-[#F5F0FF] flex items-center justify-center p-6">
          <div className="max-w-md w-full">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 text-center">
              {getStatusIcon()}

              <h1 className="text-2xl font-bold text-gray-900 mt-6 mb-2">
                {status === 'success' && 'Payment Successful'}
                {status === 'failed' && 'Payment Failed'}
                {status === 'pending' && 'Payment Pending'}
                {status === 'error' && 'Something Went Wrong'}
                {status === 'loading' && 'Processing...'}
              </h1>

              <p className="text-gray-500 text-sm mb-2">{statusMessage}</p>

              {customerRef && (
                <p className="text-xs text-gray-400 mb-6">
                  Reference: {customerRef}
                </p>
              )}

              {campaignName && (
                <div className="bg-[#FDF4FA] rounded-xl p-3 mb-6">
                  <span className="text-sm text-gray-500">Campaign:</span>
                  <span className="ml-2 font-semibold text-gray-900">{campaignName}</span>
                </div>
              )}

              {status === 'loading' && (
                <div className="bg-gray-50 rounded-xl p-3 mb-6">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <div className="w-4 h-4 border-2 border-[#C1027D] border-t-transparent rounded-full animate-spin" />
                    Verifying... (attempt {retryCount} of 30)
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3">
                {status === 'success' && (
                  <button
                    onClick={() => router.push('/messaging')}
                    className="w-full py-3 px-6 bg-[#C1027D] text-white rounded-xl font-semibold hover:bg-[#a8016d] transition-colors"
                  >
                    Back to Messaging
                  </button>
                )}

                {status === 'failed' && (
                  <>
                    <button
                      onClick={() => router.push('/messaging')}
                      className="w-full py-3 px-6 bg-[#C1027D] text-white rounded-xl font-semibold hover:bg-[#a8016d] transition-colors"
                    >
                      Try Again
                    </button>
                  </>
                )}

                {(status === 'error' || status === 'pending') && (
                  <button
                    onClick={() => router.push('/messaging')}
                    className="w-full py-3 px-6 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Back to Messaging
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    </ToolLayout>
  );
}
