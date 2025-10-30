import MessageComponent from './components/MessageComponent';

const App = () => {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Демонстрація axios + Promise + затримка</h1>
      <MessageComponent />
    </div>
  );
};

export default App;