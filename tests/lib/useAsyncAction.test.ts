// Libs
import { act, renderHook } from '@testing-library/react';
// Local
import { useAsyncAction } from '../../src/shared/lib/useAsyncAction';

describe('useAsyncAction', () => {
  it('returns the result and clears the running state', async () => {
    const { result } = renderHook(() => useAsyncAction());

    let value: string | undefined;
    await act(async () => {
      value = await result.current.run(async () => 'ok');
    });

    expect(value).toBe('ok');
    expect(result.current.running).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('keeps the running state while the action is pending', async () => {
    const { result } = renderHook(() => useAsyncAction());
    let finish: () => void = () => undefined;

    let pending: Promise<unknown> = Promise.resolve();
    act(() => {
      pending = result.current.run(() => new Promise<void>((resolve) => (finish = resolve)));
    });
    expect(result.current.running).toBe(true);

    await act(async () => {
      finish();
      await pending;
    });
    expect(result.current.running).toBe(false);
  });

  it('turns a failure into a message and hands it to onError', async () => {
    const onError = vi.fn();
    const { result } = renderHook(() => useAsyncAction(onError));

    let value: unknown = 'untouched';
    await act(async () => {
      value = await result.current.run(async () => {
        throw new Error('Sem conexão');
      });
    });

    expect(value).toBeUndefined();
    expect(result.current.error).toBe('Sem conexão');
    expect(onError).toHaveBeenCalledWith('Sem conexão');
  });

  it('clears the previous error when it runs again', async () => {
    const { result } = renderHook(() => useAsyncAction());

    await act(async () => {
      await result.current.run(async () => {
        throw new Error('Falhou');
      });
    });
    await act(async () => {
      await result.current.run(async () => 'ok');
    });

    expect(result.current.error).toBeNull();
  });
});
