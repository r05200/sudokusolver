import { Link, useRouteError, isRouteErrorResponse } from 'react-router-dom'
import Navbar from './Navbar'

function getErrorInfo(routeError) {
  // the '*' route renders this page directly, so there is no route error: treat it as a 404
  if (routeError === undefined || (isRouteErrorResponse(routeError) && routeError.status === 404)) {
    return {
      code: '404',
      message: 'Page not found',
      sentence: "The page you're looking for doesn't exist or has been moved."
    }
  }
  if (isRouteErrorResponse(routeError)) {
    return {
      code: String(routeError.status),
      message: routeError.statusText || 'Something went wrong',
      sentence: 'An error occurred while loading this page.'
    }
  }
  return {
    code: 'Oops',
    message: 'Something went wrong',
    sentence: 'An unexpected error occurred. Try going back to the home page.'
  }
}

function ErrorPage() {
  const routeError = useRouteError()
  const { code, message, sentence } = getErrorInfo(routeError)

  return (
    <div className='flex flex-col h-screen'>
      <Navbar />
      <div className='flex flex-1 flex-col items-center justify-center gap-4 text-center px-4'>
        <div className='text-8xl font-bold text-nav-button'>{code}</div>
        <div className='text-2xl font-semibold text-slate-700'>{message}</div>
        <p className='text-slate-500 max-w-md'>
          {sentence}
        </p>
        <Link
          to='/'
          className='mt-4 px-6 py-3 rounded-full bg-nav-button text-white text-lg transition duration-150 hover:bg-nav-button-hover'
        >
          Go to Home
        </Link>
      </div>
    </div>
  )
}

export default ErrorPage
