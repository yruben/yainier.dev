// Shared checks for the contact and hire forms.
//
// Scanners that look for open forms submit them with filler ("Test" / "Test")
// to see whether the mail goes out. None of this replaces a challenge such as
// Turnstile: it only keeps that noise out of the inbox.

/** What a scanner types to see whether the form answers. Compared after normalizing. */
const FILLER = new Set([
    'test', 'testing', 'tester', 'test test', 'test message', 'this is a test', 'just testing',
    'prueba', 'pruebas', 'probando', 'esto es una prueba', 'mensaje de prueba',
    'hello', 'hi', 'hey', 'hola', 'hello world', 'asdf', 'asd', 'qwerty', 'abc', 'xxx', 'aaa',
    'message', 'mensaje', 'name', 'nombre', 'none', 'null', 'undefined', 'n a', 'na',
])

const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i
const CONTROL = /[\u0000-\u001f\u007f]/

/** The shortest text that can say what someone wants. */
export const MIN_MESSAGE_LENGTH = 20

const normalize = (value: string) =>
    value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^\p{L}\p{N}]+/gu, ' ')
        .trim()

const isFiller = (value: string) => {
    const text = normalize(value)
    // Empty after normalizing (only symbols) or only digits is filler too
    return text === '' || /^\d+$/.test(text) || FILLER.has(text) || FILLER.has(text.replace(/\s*\d+$/, ''))
}

export type Verdict = 'ok' | 'invalid' | 'probe'

/**
 * `invalid`: a person can fix it, so tell them. `probe`: a scanner; answer as
 * if it had worked so it learns nothing, and send nothing.
 */
export function inspect({ name, email, message }: { name: string; email: string; message: string }): Verdict {
    // Line breaks in a single-line field are an attempt to inject mail headers
    if (CONTROL.test(name) || CONTROL.test(email)) return 'probe'
    if (isFiller(message) || isFiller(name) || normalize(name) === normalize(message)) return 'probe'
    if (!EMAIL.test(email) || email.length > 254 || name.length > 120) return 'invalid'
    if (message.length < MIN_MESSAGE_LENGTH) return 'invalid'
    return 'ok'
}

/** A form posted from another site, or by a script that says where it comes from. */
export function isCrossSite(request: Request): boolean {
    const origin = request.headers.get('Origin')
    if (!origin) return false
    try {
        return new URL(origin).host !== new URL(request.url).host
    } catch {
        return true
    }
}
