import { useEffect, useRef, useState, useCallback } from 'react';

export const useWebSocket = (url) => {
  const ws = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [data, setData] = useState(null);

  // Connect to WebSocket
  useEffect(() => {
    // Placeholder: In production, replace with real WebSocket URL
    // ws.current = new WebSocket(url);
    
    console.log('WebSocket connection placeholder - connect to:', url);
    
    setIsConnected(true);

    return () => {
      if (ws.current) {
        ws.current.close();
        setIsConnected(false);
      }
    };
  }, [url]);

  // Send message through WebSocket
  const send = useCallback((message) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(message));
    } else {
      console.log('WebSocket message queued:', message);
    }
  }, []);

  const joinRoom = useCallback((roomId, userId) => {
    send({
      type: 'JOIN_ROOM',
      payload: { roomId, userId },
    });
  }, [send]);

  const leaveRoom = useCallback((roomId) => {
    send({
      type: 'LEAVE_ROOM',
      payload: { roomId },
    });
  }, [send]);

  const updatePlayer = useCallback((roomId, playerData) => {
    send({
      type: 'UPDATE_PLAYER',
      payload: { roomId, playerData },
    });
  }, [send]);

  const sendDebateEvent = useCallback((roomId, eventData) => {
    send({
      type: 'DEBATE_EVENT',
      payload: { roomId, eventData },
    });
  }, [send]);

  return {
    isConnected,
    data,
    send,
    joinRoom,
    leaveRoom,
    updatePlayer,
    sendDebateEvent,
  };
};

export default useWebSocket