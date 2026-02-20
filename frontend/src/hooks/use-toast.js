import { useState, useCallback } from 'react';

export const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(({ title, description, variant = 'default' }) => {
    // Para simplificar, vamos usar alert por enquanto
    // Em produção, você pode usar uma biblioteca como react-hot-toast ou criar um componente Toast próprio
    if (variant === 'destructive') {
      alert(`${title}\n${description}`);
    } else {
      alert(`${title}\n${description}`);
    }

    // Se quiser implementar um sistema de toast visual, você pode fazer assim:
    // const id = Date.now();
    // setToasts((prev) => [...prev, { id, title, description, variant }]);
    // setTimeout(() => {
    //   setToasts((prev) => prev.filter((t) => t.id !== id));
    // }, 3000);
  }, []);

  return { toast, toasts };
};
