import { Component } from 'react';
import Clock from './Clock';
import type { ClockData } from '../types';

interface ClockListProps {
  clocks: ClockData[];
  onDelete: (id: string) => void;
}

class ClockList extends Component<ClockListProps> {
  render() {
    const { clocks, onDelete } = this.props;

    if (clocks.length === 0) {
      return <div className="empty-state">Часов пока нет. Добавьте новые!</div>;
    }

    return (
      <div className="clock-list">
        {clocks.map((clock) => (
          <Clock key={clock.id} clock={clock} onDelete={onDelete} />
        ))}
      </div>
    );
  }
}

export default ClockList;
