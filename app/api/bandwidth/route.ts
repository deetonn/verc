export async function GET() 
{
    const one = Array(1024).fill(1024);
    const two = Array(1024).fill(one);
    const three = Array(1024).fill(two);
    const four = Array(1024).fill(three);

    return four;
}