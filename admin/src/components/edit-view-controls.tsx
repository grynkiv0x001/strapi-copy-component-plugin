import { useEffect, useState } from 'react'

import { unstable_useContentManagerContext as useContentManagerContext } from '@strapi/strapi/admin'
import { Box, Button, Flex, SingleSelect, SingleSelectOption } from '@strapi/design-system'
import { Duplicate, Plus } from '@strapi/icons'

import { formatName, removeIds } from '../utils'

export const EditViewControls = () => {
  const { form, components }: { form: any; components: any } = useContentManagerContext()
  const [selectedIndex, setSelectedIndex] = useState<number>(-1)
  const [selectedComponent, setSelectedComponent] = useState<any | null>(null)

  const searchParams = new URLSearchParams(window.location.search)
  const isPublished = searchParams.get('status') === 'published'
  const canPaste =
    Object.keys(components).length > 0 && selectedComponent?.__component in components

  const values = form?.values || form?.initialValues || {}

  useEffect(() => {
    const data = localStorage.getItem('cmsComponentCopy')

    if (data) {
      setSelectedComponent(JSON.parse(data))
    }
  }, [])

  if (!values || !Array.isArray(values.contentSections)) {
    return null
  }

  if (isPublished) {
    return null
  }

  const handleCopy = () => {
    const section = values.contentSections[selectedIndex]

    if (section) {
      setSelectedComponent(section)
      localStorage.setItem('cmsComponentCopy', JSON.stringify(section))
    }
  }

  const handlePaste = () => {
    if (selectedComponent) {
      const cloneWithoutIds = removeIds(selectedComponent)
      const newContentSections = [...values.contentSections, cloneWithoutIds]

      form.setValues({
        ...values,
        contentSections: newContentSections,
      })
    }
  }

  return (
    <Flex direction="column" marginTop={4} marginBottom={4} gap={2} style={{ width: '100%' }}>
      <Box width="100%">
        <SingleSelect
          label="Component"
          name="component"
          id="component"
          onChange={(value: any) => setSelectedIndex(Number(value))}
          value={selectedIndex === -1 ? '' : String(selectedIndex)}
          placeholder="Select a component to copy"
        >
          {values.contentSections.map((section: any, index: number) => (
            <SingleSelectOption key={index} value={String(index)}>
              {index + 1}. {formatName(section.__component)}
            </SingleSelectOption>
          ))}
        </SingleSelect>
      </Box>
      <Button
        onClick={handleCopy}
        disabled={selectedIndex === -1}
        variant="secondary"
        startIcon={<Duplicate />}
        fullWidth
      >
        Copy selected component
      </Button>

      {selectedComponent && (
        <Button
          onClick={handlePaste}
          variant="secondary"
          startIcon={<Plus />}
          disabled={!canPaste}
          fullWidth
        >
          Paste {formatName(selectedComponent.__component)} component
        </Button>
      )}
    </Flex>
  )
}
