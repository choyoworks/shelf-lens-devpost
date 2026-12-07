import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInteractablesByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {findSceneObjectByName, nextFrame, sleep} from "Leaf.lspkg/Utils/common/Utils"

function requireObject(name: string, root?: SceneObject): SceneObject {
  const object = findSceneObjectByName(name, root)
  if (!object) throw new Error(`Missing scene object: ${name}`)
  return object
}

async function select(interactor: DefaultLeafInteractor, name: string): Promise<void> {
  const target = findInteractablesByName(name, undefined, true)[0]
  if (!target) throw new Error(`Missing active control: ${name}`)
  await interactor.trigger(target)
  await nextFrame()
}

function requireText(root: SceneObject, value: string): void {
  const text = requireObject(value, root).getComponent("Component.Text")
  if (!text) throw new Error(`Missing text component: ${value}`)
  expect(text.text).toBe(value)
}

@component
export class ShelfFlow extends Scenario {
  async run(): Promise<void> {
    await sleep(750)
    const interactor = new DefaultLeafInteractor()
    const leftTag = requireObject("Tag 500 g")
    const rightTag = requireObject("Tag 1 kg")
    const left = requireObject("Chinese translation 500 g", leftTag)
    const right = requireObject("Chinese translation 1 kg", rightTag)
    const comparison = requireObject("Unit price comparison")

    expect(requireObject("Select 500 g", leftTag).enabled).toBe(true)
    expect(requireObject("Select 1 kg", rightTag).enabled).toBe(true)
    expect(left.enabled).toBe(false)
    expect(right.enabled).toBe(false)
    expect(comparison.enabled).toBe(false)

    await select(interactor, "Select 500 g")
    expect(left.enabled).toBe(true)
    expect(right.enabled).toBe(false)
    expect(comparison.enabled).toBe(false)
    requireText(left, "大米")
    requireText(left, "净重 500 g")
    requireText(left, "¥298")
    expect(left.getParent()?.name).toBe(leftTag.name)

    await select(interactor, "Select 1 kg")
    expect(left.enabled).toBe(true)
    expect(right.enabled).toBe(true)
    expect(comparison.enabled).toBe(true)
    requireText(right, "大米")
    requireText(right, "净重 1 kg")
    requireText(right, "¥548")
    requireText(comparison, "500 g ¥59.60   ·   1 kg ¥54.80")
    requireText(comparison, "1 kg is cheaper per 100 g")
    expect(right.getParent()?.name).toBe(rightTag.name)

    await select(interactor, "Clear")
    expect(left.enabled).toBe(false)
    expect(right.enabled).toBe(false)
    expect(comparison.enabled).toBe(false)

    await select(interactor, "Select 1 kg")
    expect(left.enabled).toBe(false)
    expect(right.enabled).toBe(true)
    expect(comparison.enabled).toBe(false)
    await select(interactor, "Select 500 g")
    expect(left.enabled).toBe(true)
    expect(comparison.enabled).toBe(true)
    await select(interactor, "Clear")
    expect(left.enabled).toBe(false)
    expect(right.enabled).toBe(false)
    expect(comparison.enabled).toBe(false)
  }
}
