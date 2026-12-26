import { useState } from 'react'
import { BsChevronLeft, BsChevronRight } from 'react-icons/bs'
import { profile, projects } from '../../config/profile'
import { useWindows } from '../../context/windowsContext'
import { covers, monthDays } from './months'
import './calendar.scss'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const startOfMonth = (date, step = 0) => new Date(date.getFullYear(), date.getMonth() + step, 1)

/** A month at a time, with what I was building and studying in it. */
export default function Calendar() {
  const { open } = useWindows()
  const today = new Date()
  const [month, setMonth] = useState(() => startOfMonth(new Date()))

  const isThisMonth = startOfMonth(today).getTime() === month.getTime()
  const name = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const built = projects.filter((project) => covers(project.period, month))
  const studied = profile.education.filter((item) => covers(item.period, month))

  return (
    <div className="calendar">
      <div className="calendar__month">
        <div className="calendar__bar">
          <h1 aria-live="polite">{name}</h1>
          <button type="button" className="push-button" aria-label="Previous month" onClick={() => setMonth(startOfMonth(month, -1))}>
            <BsChevronLeft aria-hidden />
          </button>
          <button type="button" className="push-button" onClick={() => setMonth(startOfMonth(today))}>
            Today
          </button>
          <button type="button" className="push-button" aria-label="Next month" onClick={() => setMonth(startOfMonth(month, 1))}>
            <BsChevronRight aria-hidden />
          </button>
        </div>
        <div className="calendar__grid">
          {WEEKDAYS.map((day) => (
            <span key={day} className="calendar__weekday">
              {day}
            </span>
          ))}
          {monthDays(month).map((day, index) => (
            <span
              key={index}
              className={isThisMonth && day === today.getDate() ? 'calendar__day is-today' : 'calendar__day'}
              aria-current={isThisMonth && day === today.getDate() ? 'date' : undefined}
            >
              {day && <span>{day}</span>}
            </span>
          ))}
        </div>
      </div>
      <div className="calendar__events">
        {built.map((project) => (
          <button key={project.id} type="button" className="calendar__event" onClick={() => open('projects')}>
            <strong>{project.title}</strong>
            <span>{project.period}</span>
          </button>
        ))}
        {studied.map((item) => (
          <div key={item.school} className="calendar__event calendar__event--study">
            <strong>{item.degree}</strong>
            <span>{item.school}</span>
          </div>
        ))}
        {built.length + studied.length === 0 && <p>Nothing in {name}.</p>}
      </div>
    </div>
  )
}
