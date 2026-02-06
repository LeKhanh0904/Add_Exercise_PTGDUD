import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UseStateReview from './UseStateReview.jsx'
import UseEffectReview from './UseEffectReview.jsx'
import UseReducerReview from './UseReducerReview.jsx'
import UseRefReview from './UseRefReview.jsx'
import UseMemoReview from './UseMemoReview.jsx'
import UseCallbackReview from './UseCallbackReview.jsx'

import FetchReviewThen from './FetchReviewThen.jsx'
import FetchReviewAsyncAwait from './FetchReviewAsyncAwait.jsx'
import AxiosReview from './AxiosReview.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <UseStateReview/> */}
    {/* <UseEffectReview/> */}
    {/* <UseReducerReview/> */}
    {/* <UseRefReview/> */}
    {/* <UseMemoReview/> */}
    {/* <UseCallbackReview/> */}

    {/* <FetchReviewThen/> */}
    {/* <FetchReviewAsyncAwait/> */}
    {/* <AxiosReview/> */}

    <App/>

  </StrictMode>,
)
