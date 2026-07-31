import { Navigate, useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'

/** @name 旧项目路径到藏品 slug 的映射(按需填写,如 `{ 'old-id': 'vault-slug' }`) */
const LEGACY_PROJECT_SLUGS: Record<string, string> = {}

export default function LegacyProjectRedirect() {
  const { id } = useParams()
  const slug = id ? LEGACY_PROJECT_SLUGS[id] : undefined

  return slug
    ? <Navigate replace to={`/vault/${slug}`} />
    : <NotFoundPage />
}
