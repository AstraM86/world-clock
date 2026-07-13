import { Component } from 'react';
import type { ClockData } from '../types';

interface ClockProps {
  clock: ClockData;
  onDelete: (id: string) => void;
}

interface ClockState {
  time: Date;
}

class Clock extends Component<ClockProps, ClockState> {
  private timerId: number | null = null;

  constructor(props: ClockProps) {
    super(props);
    this.state = {
      time: new Date(),
    };
  }

  componentDidMount(): void {
    this.updateTime();
    this.timerId = window.setInterval(() => this.updateTime(), 1000);
  }

  componentWillUnmount(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  updateTime = (): void => {
    const { timezone } = this.props.clock;
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const cityTime = new Date(utc + timezone * 3600000);
    
    this.setState({ time: cityTime });
  };

  render() {
    const { name, id } = this.props.clock;
    const { time } = this.state;

    const seconds = time.getSeconds();
    const minutes = time.getMinutes();
    const hours = time.getHours() % 12;

    const secondDeg = seconds * 6;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const hourDeg = hours * 30 + minutes * 0.5;

    return (
      <div className="clock-wrapper">
        <div className="clock-name">{name}</div>
        <div className="clock-face">
          {[...Array(12)].map((_, i) => (
             <div key={i} className="tick" style={{ transform: `rotate(${i * 30}deg)` }} />
          ))}

          <div className="hand hour-hand" style={{ transform: `rotate(${hourDeg}deg)` }} />
          <div className="hand minute-hand" style={{ transform: `rotate(${minuteDeg}deg)` }} />
          <div className="hand second-hand" style={{ transform: `rotate(${secondDeg}deg)` }} />
          <div className="center-dot" />
          
          <div className="delete-btn" onClick={() => this.props.onDelete(id)}>
            ×
          </div>
        </div>
      </div>
    );
  }
}

export default Clock;
