
export async function GET() 
{
    await new Promise(resolve => setTimeout(resolve, 60_000));
    return 0;
}