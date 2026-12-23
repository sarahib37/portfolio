
"use client"

import { useEffect, useState } from "react"
import CountUp from "react-countup"
import { projects, skills } from "@/lib/utils"

const getYearsExperience = () => {
  const startDate = new Date(2024, 1, 1)
  const today = new Date()

  let years = today.getFullYear() - startDate.getFullYear()

  const anniversaryPassed =
    today.getMonth() > startDate.getMonth() ||
    (
      today.getMonth() === startDate.getMonth() &&
      today.getDate() >= startDate.getDate()
    )

  if (!anniversaryPassed) {
    years--
  }

  return years
}

const Stats = ({ className = "" }) => {
  const [commits, setCommits] = useState(null)

  useEffect(() => {
    const fetchCommits = async () => {
      try {
        const response = await fetch("/api/github-commits")

        if (!response.ok) {
          throw new Error("Failed to fetch GitHub commits")
        }

        const data = await response.json()
        setCommits(data.totalCommits)
      } catch (error) {
        console.error(error)
      }
    }

    fetchCommits()
  }, [])

  const stats = [
    {
      num: getYearsExperience(),
      suffix: "+",
      text: "Years of experience"
    },
    {
      num: projects.length,
      text: "Projects completed"
    },
    {
      num: skills.skillList.length,
      text: "Technologies mastered"
    },
    {
      num: commits,
      text: "Code commits"
    }
  ]

  return (
    <section className={`pt-4 pb-12 xl:pt-0 ${className}`}>
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-6 max-w-[80vw] mx-auto xl:max-w-none">

          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex-1 flex gap-4 items-center justify-center xl:justify-start"
            >
              <div className="text-4xl xl:text-6xl font-extrabold">
                {stat.num !== null ? (
                  <CountUp
                    end={stat.num}
                    duration={3}
                    delay={0.5}
                    suffix={stat.suffix || ""}
                  />
                ) : (
                  "—"
                )}
              </div>

              <p
                className={`${
                  stat.text.length < 15
                    ? "max-w-[100px]"
                    : "max-w-[150px]"
                } leading-snug text-white/80`}
              >
                {stat.text}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Stats