import { useEffect, useState } from 'react'
import axios from 'axios'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface TwitterStats {
  followers: number
  following: number
  tweets: number
}

interface Tweet {
  id: string
  text: string
  public_metrics: {
    like_count: number
    retweet_count: number
    reply_count: number
  }
  created_at: string
}

interface BriefingData {
  date: string
  ideas: number
}

export default function Dashboard() {
  const [twitterStats, setTwitterStats] = useState<TwitterStats | null>(null)
  const [recentTweets, setRecentTweets] = useState<Tweet[]>([])
  const [briefingData, setBriefingData] = useState<BriefingData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const bearerToken = process.env.NEXT_PUBLIC_TWITTER_BEARER_TOKEN
      const handle = process.env.NEXT_PUBLIC_TWITTER_HANDLE

      if (!bearerToken || !handle) {
        setError('Twitter credentials not configured')
        return
      }

      // Fetch user info and recent tweets
      const userResponse = await axios.get(
        `https://api.twitter.com/2/users/by/username/${handle}?user.fields=public_metrics`,
        {
          headers: {
            Authorization: `Bearer ${bearerToken}`,
          },
        }
      )

      const userId = userResponse.data.data.id
      const stats = userResponse.data.data.public_metrics

      setTwitterStats({
        followers: stats.followers_count,
        following: stats.following_count,
        tweets: stats.tweet_count,
      })

      // Fetch recent tweets
      const tweetsResponse = await axios.get(
        `https://api.twitter.com/2/users/${userId}/tweets?max_results=10&tweet.fields=public_metrics,created_at`,
        {
          headers: {
            Authorization: `Bearer ${bearerToken}`,
          },
        }
      )

      setRecentTweets(tweetsResponse.data.data || [])

      // Simulate briefing data (in real app, would fetch from Supabase)
      const mockBriefingData = [
        { date: 'Mon', ideas: 4 },
        { date: 'Tue', ideas: 3 },
        { date: 'Wed', ideas: 5 },
        { date: 'Thu', ideas: 2 },
        { date: 'Fri', ideas: 6 },
        { date: 'Sat', ideas: 1 },
        { date: 'Sun', ideas: 3 },
      ]
      setBriefingData(mockBriefingData)

      setError(null)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch data')
      console.error('Error fetching data:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-xl">Loading analytics...</div>
      </div>
    )
  }

  const avgLikes =
    recentTweets.length > 0
      ? Math.round(
          recentTweets.reduce((sum, t) => sum + t.public_metrics.like_count, 0) /
            recentTweets.length
        )
      : 0

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
          <p className="text-gray-400">@{process.env.NEXT_PUBLIC_TWITTER_HANDLE}</p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Stats Cards */}
        {twitterStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-gray-400 text-sm font-medium mb-1">Followers</div>
              <div className="text-3xl font-bold">{twitterStats.followers.toLocaleString()}</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-gray-400 text-sm font-medium mb-1">Avg Likes</div>
              <div className="text-3xl font-bold">{avgLikes}</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-gray-400 text-sm font-medium mb-1">Total Tweets</div>
              <div className="text-3xl font-bold">{twitterStats.tweets}</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="text-gray-400 text-sm font-medium mb-1">Following</div>
              <div className="text-3xl font-bold">{twitterStats.following}</div>
            </div>
          </div>
        )}

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Briefing Ideas Trend */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-bold mb-4">Ideas Per Day</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={briefingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="date" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #444' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="ideas" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Tweet Performance */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-bold mb-4">Top Engagement Metrics</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={recentTweets.slice(0, 5).map((t, i) => ({
                  index: `Tweet ${i + 1}`,
                  likes: t.public_metrics.like_count,
                  retweets: t.public_metrics.retweet_count,
                  replies: t.public_metrics.reply_count,
                }))}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="index" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #444' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="likes" fill="#3b82f6" />
                <Bar dataKey="retweets" fill="#10b981" />
                <Bar dataKey="replies" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Tweets */}
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-4">Recent Tweets</h2>
          <div className="space-y-4">
            {recentTweets.slice(0, 5).map((tweet) => (
              <div key={tweet.id} className="bg-gray-900 rounded p-4 border border-gray-700">
                <p className="text-gray-100 mb-2">{tweet.text}</p>
                <div className="flex gap-6 text-sm text-gray-400">
                  <span>❤️ {tweet.public_metrics.like_count} likes</span>
                  <span>🔄 {tweet.public_metrics.retweet_count} retweets</span>
                  <span>💬 {tweet.public_metrics.reply_count} replies</span>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  {new Date(tweet.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <button
            onClick={fetchData}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white transition"
          >
            Refresh Data
          </button>
        </div>
      </div>
    </div>
  )
}
