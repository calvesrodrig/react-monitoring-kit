import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useErrorMonitoring } from './useErrorMonitoring';

export const useRouteTracking = () => {
    const location = useLocation();
    const { addContext } = useErrorMonitoring();

    useEffect(() => {
        addContext('route', {
            pathname: location.pathname,
            search: location.search,
            hash: location.hash,
        })
    }, [location])
}