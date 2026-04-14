import { useState } from 'react';

interface ListaDeConsagrados {
  id: string;
  texto: string;
}

export function useConsagrados() {
  const [consagrados, setConsagrados] = useState<ListaDeConsagrados[]>([]);
  const [novoConsagrado, setNovoConsagrado] = useState<string>('');

  const adicionarConsagrado = () => {
    if (!novoConsagrado.trim()) return;

    setConsagrados(prev => [
      ...prev,
      { id: Date.now().toString(), texto: novoConsagrado }
    ]);

    setNovoConsagrado('');
  };

  const removerConsagrado = (id: string) => {
    setConsagrados(prev => prev.filter(item => item.id !== id));
  };

  return {
    consagrados,
    novoConsagrado,
    setNovoConsagrado,
    adicionarConsagrado,
    removerConsagrado
  };
}