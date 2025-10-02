
export default async function NotFoundPage({ request }: { request: Request }) {
  const url = new URL(request.url).pathname;
  
  return (
    <div className="w-full border-t bg-white text-sm text-gray-500 py-4">
      <title>404 - Not Found </title>
      <h1>404 - Not Found</h1>
      <p>The page {url} was not found</p>
    </div>
  );
}