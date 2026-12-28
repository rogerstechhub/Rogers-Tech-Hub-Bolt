import React, { ErrorInfo, ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export default class AppErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Rogers Tech Hub failed to render:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#080d1f', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
          <section style={{ width: '100%', maxWidth: 520, textAlign: 'center' }}>
            <div style={{ fontSize: 13, letterSpacing: 3, color: '#70b7ff', fontWeight: 700 }}>ROGERS TECH HUB</div>
            <h1 style={{ fontSize: 28, margin: '18px 0 10px' }}>We’re fixing a temporary display issue.</h1>
            <p style={{ color: '#c4cde0', lineHeight: 1.6 }}>The page encountered an unexpected error. Your account and saved information have not been changed.</p>
            <button onClick={() => window.location.reload()} style={{ marginTop: 24, border: 0, borderRadius: 12, padding: '13px 22px', background: '#3285f6', color: '#fff', fontWeight: 700, fontSize: 15 }}>Reload website</button>
            <p style={{ marginTop: 22, fontSize: 12, color: '#8996ae' }}>Turning Ideas Into Powerful Digital Experiences.</p>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}
