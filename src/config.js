// Automatically detect the API URL based on where the app is running
export const getApiUrl = () => {
  // Get the host from window.location
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  
  // If running on localhost, use localhost for API
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return `${protocol}//localhost:5000`;
  }
  
  // Otherwise, use the same IP/domain
  return `${protocol}//${hostname}:5000`;
};

export const API_BASE_URL = getApiUrl();
