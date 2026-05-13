import { useEffect, useRef } from 'react';

function useCloseOnClickOutside(onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest(".Dropdown-control") &&
      !(event.target as HTMLElement).closest(".Dropdown-menu")) {
        onClose();
      }
    }
    // document.body.classList.add("no-scroll");
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      // document.body.classList.remove("no-scroll");
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return ref;
}

export default useCloseOnClickOutside;