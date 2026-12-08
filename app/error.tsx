'use client'

import { useEffect } from 'react'

export default function ErrorBoundary({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  const digest =
    typeof error === 'object' &&
    error !== null &&
    'digest' in error &&
    typeof error.digest === 'string'
      ? error.digest
      : undefined

  useEffect(() => {
    console.error('Route error:', error)
  }, [error])

  return (
    <div className='flex flex-col items-center justify-center min-h-[400px] gap-4'>
      <h2 className='text-xl font-semibold'>Es ist ein Fehler aufgetreten.</h2>
      <p className='text-sm text-gray-500 dark:text-gray-400'>
        {digest ? `Error ID: ${digest}` : 'An unexpected error occurred'}
      </p>
      <button
        type='button'
        onClick={retry}
        className='rounded bg-black px-4 py-2 text-white hover:bg-gray-800'
      >
            Erneut versuchen
      </button>
    </div>
  )
}