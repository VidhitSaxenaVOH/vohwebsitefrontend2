const handleResponse = async (response: Response): Promise<any> => {
  const contentType = response.headers.get('content-type');

  if (contentType && contentType.includes('application/json')) {
    const data = await response.json();
    if (!response.ok) {
      throw { error: data?.error };
    }
    return data;
  } else if (contentType && contentType.includes('text')) {
    return response.text();
  } else {
    throw { error: `Unsupported content type: ${contentType}` };
  }
};

export const getAPICall = async (
  url: string,
  headers: Record<string, string> = {}
): Promise<[any, any]> => {
  try {
    const requestOptions: RequestInit = {
      method: 'GET',
      headers: {
        ...headers,
        'api-key': '7wpty85e739cvohb40e615b0e23e9er7',
      },
      next: { revalidate: 30 }, // cache 30 seconds for near-instant updates
    };
    try {
      const data = await fetch(
        `${process.env.NEXT_PUBLIC_EVENTS_API_URL}${url}`,
        requestOptions
      ).then(handleResponse);
      return [data, null];
    } catch (e) {
      return [null, e];
    }
  } catch (error) {
    throw new Error('Something went wrong with the GET API call.');
  }
};
