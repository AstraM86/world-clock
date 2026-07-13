import { Component } from 'react';
import './App.css';
import ClockForm from './components/ClockForm';
import ClockList from './components/ClockList';
import type { ClockData } from './types';

interface AppState {
  clocks: ClockData[];
}

class App extends Component<object, AppState> {
  constructor(props: object) {
    super(props);
    this.state = {
      clocks: [],
    };
  }

  handleAddClock = (name: string, timezone: number): void => {
    const newClock: ClockData = {
      id: crypto.randomUUID(),
      name,
      timezone,
    };

    this.setState((prevState) => ({
      clocks: [...prevState.clocks, newClock],
    }));
  };

  handleDeleteClock = (id: string): void => {
    this.setState((prevState) => ({
      clocks: prevState.clocks.filter((clock) => clock.id !== id),
    }));
  };

  render() {
    return (
      <div className="app-container">
        <h1 className="app-title">Мировые часы</h1>
        <ClockForm onAdd={this.handleAddClock} />
        <ClockList clocks={this.state.clocks} onDelete={this.handleDeleteClock} />
      </div>
    );
  }
}

export default App;
