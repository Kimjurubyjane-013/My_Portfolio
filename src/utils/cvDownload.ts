import { onMounted, ref } from 'vue'
import { PROFILE } from '../data/profile'

let cachedBlobUrl: string | null = null
let pendingLoad: Promise<string> | null = null

/** Lazily loads public/Jue_Hnin_Pwint_Tun_CV.pdf via virtual:cv-pdf and returns a cached blob: URL so initial bundle stays small and native <a download> bypasses download-manager interception. */
export async function loadCvDownloadUrl(): Promise<string> {
  if (cachedBlobUrl) return cachedBlobUrl
  if (typeof window === 'undefined' || typeof URL.createObjectURL !== 'function') {
    return PROFILE.cvUrl
  }
  if (!pendingLoad) {
    pendingLoad = import('virtual:cv-pdf').then(({ default: cvPdfBase64 }) => {
      const binary = atob(cvPdfBase64)
      const bytes = new Uint8Array(binary.length)
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i)
      }
      cachedBlobUrl = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
      return cachedBlobUrl
    })
  }
  return pendingLoad
}

/** Reactive CV download URL that starts as PROFILE.cvUrl and upgrades lazily to a blob: URL after mount. */
export function useCvDownloadUrl() {
  const cvDownloadUrl = ref<string>(cachedBlobUrl ?? PROFILE.cvUrl)

  const preload = () => {
    void loadCvDownloadUrl().then((url) => {
      cvDownloadUrl.value = url
    })
  }

  onMounted(preload)

  return { cvDownloadUrl, preload }
}
