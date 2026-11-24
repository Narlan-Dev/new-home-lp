import { ComponentType, ReactNode, Suspense } from 'react';

import Loader from './Loader';

const Loadable = <P extends object>(Component: ComponentType<P>, fallback: ReactNode = <Loader />) =>
  function LoadableComponent(props: P) {
    return (
      <Suspense fallback={fallback}>
        <Component {...props} />
      </Suspense>
    );
  };

export default Loadable;
