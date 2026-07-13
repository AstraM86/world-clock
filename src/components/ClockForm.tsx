import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';

interface ClockFormProps {
  onAdd: (name: string, timezone: number) => void;
}

const ClockForm = ({ onAdd }: ClockFormProps) => {
  const [name, setName] = useState<string>('');
  const [timezone, setTimezone] = useState<string>('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const tz = parseFloat(timezone);
    if (name.trim() && !isNaN(tz)) {
      onAdd(name.trim(), tz);
      setName('');
      setTimezone('');
    } else {
      alert('Пожалуйста, введите корректное название и временную зону.');
    }
  };

  return (
    <div className="clock-form-container">
      <form className="clock-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="cityName">Название</label>
          <input
            id="cityName"
            type="text"
            value={name}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
            placeholder="Например: Москва"
          />
        </div>
        <div className="form-group">
          <label htmlFor="timezone">Временная зона</label>
          <input
            id="timezone"
            type="number"
            value={timezone}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setTimezone(e.target.value)}
            placeholder="Например: 3"
            step="any"
          />
        </div>
        <button type="submit">Добавить</button>
      </form>
    </div>
  );
};

export default ClockForm;
