
export const revalidate = 3600

export async function GET() {
  try {
    const response = await fetch(
      "https://api.github.com/search/commits?q=author:sarahib37&per_page=1",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: {
          revalidate: 3600,
        },
      }
    )

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`)
    }

    const data = await response.json()

    return Response.json(
      { totalCommits: data.total_count },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      }
    )
  } catch (error) {
    console.error("GitHub commits error:", error)

    return Response.json(
      { error: "Unable to retrieve GitHub commits" },
      { status: 502 }
    )
  }
}
