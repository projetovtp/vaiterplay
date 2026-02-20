import React, { createContext, useContext } from 'react';
import { ChevronDown } from 'lucide-react';
import './accordion.css';

const AccordionContext = createContext();

const Accordion = ({ type = 'single', collapsible = true, className = '', children, ...props }) => {
  const [value, setValue] = React.useState(null);

  const handleValueChange = (newValue) => {
    if (type === 'single') {
      if (collapsible) {
        setValue(value === newValue ? null : newValue);
      } else {
        setValue(newValue);
      }
    }
  };

  return (
    <AccordionContext.Provider value={{ value, onValueChange: handleValueChange, type }}>
      <div className={`accordion ${className}`} {...props}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

const AccordionItem = ({ value, className = '', children, ...props }) => {
  return (
    <div className={`accordion-item ${className}`} data-value={value} {...props}>
      {children}
    </div>
  );
};

const AccordionTrigger = ({ className = '', children, ...props }) => {
  const { value, onValueChange, type } = useContext(AccordionContext);
  const item = React.useContext(AccordionContext);
  const itemValue = React.useRef(null);
  
  React.useEffect(() => {
    const itemElement = props['data-item-value'] || itemValue.current?.closest('[data-value]');
    if (itemElement) {
      itemValue.current = itemElement.getAttribute('data-value');
    }
  }, []);

  const isOpen = value === itemValue.current || (props['data-item-value'] && value === props['data-item-value']);

  const handleClick = () => {
    const itemElement = itemValue.current?.closest('[data-value]') || props['data-item-value'];
    if (itemElement) {
      const itemValueAttr = typeof itemElement === 'string' ? itemElement : itemElement.getAttribute('data-value');
      onValueChange(itemValueAttr);
    }
  };

  return (
    <button
      type="button"
      className={`accordion-trigger ${isOpen ? 'accordion-trigger-open' : ''} ${className}`}
      onClick={handleClick}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown className={`accordion-chevron ${isOpen ? 'accordion-chevron-open' : ''}`} />
    </button>
  );
};

const AccordionContent = ({ className = '', children, ...props }) => {
  const { value } = useContext(AccordionContext);
  const contentRef = React.useRef(null);
  const itemValue = React.useRef(null);

  React.useEffect(() => {
    const itemElement = contentRef.current?.closest('[data-value]');
    if (itemElement) {
      itemValue.current = itemElement.getAttribute('data-value');
    }
  }, []);

  const isOpen = value === itemValue.current;

  return (
    <div
      ref={contentRef}
      className={`accordion-content ${isOpen ? 'accordion-content-open' : ''} ${className}`}
      {...props}
    >
      {isOpen && <div className="accordion-content-inner">{children}</div>}
    </div>
  );
};

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
