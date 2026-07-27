import {useCallback, useState} from 'react';


/** One snackbar per screen. showToast('Saved.') */
export function useToast() {
  const [message, setMessage] = useState('');
  const visible = message.length > 0;


  const showToast = useCallback((text: string) => setMessage(text), []);
  const hideToast = useCallback(() => setMessage(''), []);


  return {message, visible, showToast, hideToast};
}


export default useToast;
