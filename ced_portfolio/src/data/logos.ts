// Tools are shown as plain words, so a tech entry is just its name.
// The second argument is kept so the data files read the same as before.
export interface Tech {
  name: string
}

export const tech = (name: string, _file?: string): Tech => ({ name })
