<template>
  <div style="border: 1px solid #ccc; border-radius: 4px; overflow: hidden;">
    <Toolbar
      style="border-bottom: 1px solid #ccc"
      :editor="editorRef"
      :defaultConfig="toolbarConfig"
      :mode="mode"
    />
    <Editor
      style="height: 400px; overflow-y: hidden;"
      v-model="valueHtml"
      :defaultConfig="editorConfig"
      :mode="mode"
    />
  </div>
</template>

<script>
import '@wangeditor/editor/dist/css/style.css' // 引入 wangEditor 样式
import { onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'

export default {
  name: 'RichEditor',
  components: { Editor, Toolbar },
  props: {
    // 接收父组件传过来的初始 HTML 内容
    modelValue: {
      type: String,
      default: ''
    }
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    // 编辑器实例，必须用 shallowRef
    const editorRef = shallowRef()

    // 内容 HTML
    const valueHtml = ref(props.modelValue)

    // 监听父组件的值变化（比如清空表单或回显数据）
    watch(() => props.modelValue, (newValue) => {
      valueHtml.value = newValue
    })

    // 监听编辑器内部的内容变化，实时同步给父组件
    watch(valueHtml, (newValue) => {
      emit('update:modelValue', newValue)
    })

    const toolbarConfig = {}
    const editorConfig = { 
      placeholder: '请输入正文内容...' 
      // 以后如果需要配置图片上传，可以在这里加配制项
    }

    // 组件销毁时，及时销毁编辑器
    onBeforeUnmount(() => {
      const editor = editorRef.value
      if (editor == null) return
      editor.destroy()
    })

    return {
      editorRef,
      valueHtml,
      toolbarConfig,
      editorConfig,
      mode: 'default' // 默认模式
    }
  }
}
</script>