import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@emotion/react'; //! Emotion Theme
import { theme } from '@/constants'; //! Emotion Theme


//! Aбсолютний шлях + Реекспорт
import {
  App,
  AppCounter,
  AppFiltration1,
  AppFiltration2,
  AppFiltration3,
  AppFiltration4,
  AppColorBox,
  AppUncontrolledElementsForm,
  AppControlledElementsForm,
  AppComplexForm,
  AppSearchDebounce,
  AppSearchDebounceTextBacklight
} from '@/components/App';

//todo: var.1  Підключення Normalize (npm i normalize.css)
// import 'normalize.css';  //! var.1 підключення тільки Normalize
// import './index1.css'; //! підключення тільки Reset CSS

//todo: var.2  Підключення Normalize (npm i -D postcss-normalize + postcss.config.js)
import './index.css'; //! підключення Normalize і Reset CSS



createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <BrowserRouter basename="/airplane-model-store3-state2-form1">
      <ThemeProvider theme={theme}>
        <App />
        {/* <AppCounter /> */}
        {/* <AppFiltration1 /> */}
        {/* <AppFiltration2 /> */}
        {/* <AppFiltration3 /> */}
        {/* <AppFiltration4 /> */}
        {/* <AppColorBox /> */}
        {/* <AppUncontrolledElementsForm onSubmit={values => console.log(values)} /> */}
        {/* <AppControlledElementsForm /> */}
        {/* <AppComplexForm onSubmit={values => console.log(values)} /> */}
        {/* <AppSearchDebounce /> */}
        {/* <AppSearchDebounceTextBacklight /> */}
      </ThemeProvider>
    </BrowserRouter>
  // </StrictMode >
);


