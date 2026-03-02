/**
 * A reusable API call function
 * @template T The expected shape of the JSON response
 */
export async function apiCall<T>(method="post",headers:Record<string, string>,body?:any,url:string){
 const response = await fetch(url,{
    method,
    headers:{
        'Content-Type':'application/json',
        ...headers
    },
    body: body ? JSON.stringify(body) : undefined,
 })    
 if (!response.ok) {
    throw new Error(`Error: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}