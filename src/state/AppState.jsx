import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { loadState, saveState, resetState } from '../utils/storage.js'
import { makeInitialState } from '../data/mock.js'

const StateContext = createContext(null)
const DispatchContext = createContext(null)

function updateById(list, id, patch) {
  return list.map((x) => (x.id === id ? { ...x, ...patch } : x))
}

function updateTask(state, taskId, patch) {
  return {
    ...state,
    kanban: {
      ...state.kanban,
      tasks: updateById(state.kanban.tasks, taskId, patch)
    }
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'auth/login': {
      return { ...state, session: { isAuthed: true, userId: action.userId } }
    }
    case 'auth/logout': {
      return { ...state, session: { isAuthed: false, userId: null } }
    }
    case 'team/create': {
      const team = action.team
      return { ...state, teams: [team, ...state.teams] }
    }
    case 'team/rename': {
      return { ...state, teams: updateById(state.teams, action.teamId, { name: action.name }) }
    }
    case 'team/setRole': {
      return {
        ...state,
        teams: state.teams.map((t) => {
          if (t.id !== action.teamId) return t
          return {
            ...t,
            members: t.members.map((m) =>
              m.userId === action.userId ? { ...m, roleKey: action.roleKey } : m
            )
          }
        })
      }
    }
    case 'team/addMember': {
      return {
        ...state,
        teams: state.teams.map((t) => {
          if (t.id !== action.teamId) return t
          if (t.members.some((m) => m.userId === action.userId)) return t
          return {
            ...t,
            members: [...t.members, { userId: action.userId, roleKey: action.roleKey }]
          }
        })
      }
    }
    case 'kanban/taskCreate': {
      return {
        ...state,
        kanban: {
          ...state.kanban,
          tasks: [action.task, ...state.kanban.tasks]
        },
        notifications: [
          { id: action.task.id + '_n', at: new Date().toISOString().slice(0, 10), text: `Создана задача: “${action.task.title}”.` },
          ...state.notifications
        ]
      }
    }
    case 'kanban/taskMove': {
      return updateTask(state, action.taskId, { columnId: action.columnId, order: action.order })
    }
    case 'kanban/taskAssign': {
      return updateTask(state, action.taskId, { assigneeId: action.userId })
    }
    case 'kanban/taskEdit': {
      return updateTask(state, action.taskId, action.patch)
    }
    case 'updates/create': {
      return { ...state, updates: [action.update, ...state.updates] }
    }
    case 'demo/reset': {
      resetState()
      return makeInitialState()
    }
    default:
      return state
  }
}

export function AppStateProvider({ children }) {
  const persisted = useMemo(() => loadState(), [])
  const [state, dispatch] = useReducer(reducer, persisted ?? makeInitialState())

  useEffect(() => {
    saveState(state)
  }, [state])

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>{children}</DispatchContext.Provider>
    </StateContext.Provider>
  )
}

export function useAppState() {
  const ctx = useContext(StateContext)
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider')
  return ctx
}

export function useAppDispatch() {
  const ctx = useContext(DispatchContext)
  if (!ctx) throw new Error('useAppDispatch must be used inside AppStateProvider')
  return ctx
}
