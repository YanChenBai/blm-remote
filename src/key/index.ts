export const QUERY_KEY = {
  root: () => ['remote'],
  sessionWithRooms: () => [...QUERY_KEY.root(), 'sessionWithRooms'],
  emoticon: (wmid?: string) => [...QUERY_KEY.root(), 'emoticon', wmid ?? ''],
}
