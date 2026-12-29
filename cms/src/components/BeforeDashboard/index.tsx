import { Banner } from '@payloadcms/ui/elements/Banner'
import React from 'react'

import './index.scss'

const baseClass = 'before-dashboard'

const BeforeDashboard: React.FC = () => {
  return (
    <div className={baseClass}>
      <Banner className={`${baseClass}__banner`} type="success">
        <h4>Manage your website content</h4>
      </Banner>
      Use these areas in the left menu:
      <ul className={`${baseClass}__instructions`}>
        <li>
          <strong>Website content</strong> controls shared text and page copy. Its tabs contain Homepage, Work page, Guides page, Header &amp; footer, and Brand &amp; SEO.
        </li>
        <li>
          <strong>Portfolio projects</strong> is for each project&apos;s title, category, image, alt text, and order. Use Website content for the Work page heading and call to action.
        </li>
        <li>
          <strong>Guides</strong> is for individual articles. Use Website content for the Guides page heading and labels.
        </li>
        <li><strong>Media</strong> is the shared image and video library.</li>
      </ul>
    </div>
  )
}

export default BeforeDashboard
