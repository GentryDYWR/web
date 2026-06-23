<template>
  <div class="article-publish">
    <el-card class="box-card" shadow="never" style="border-radius: 8px;">
      <template #header>
        <div class="card-header">
          <span style="font-weight: bold; font-size: 16px;">
            {{ isEditMode ? '📝 编辑随笔' : '✍️ 发布新随笔' }}
          </span>
          <el-button @click="$router.push('/admin/article')">&larr; 返回列表</el-button>
        </div>
      </template>

      <el-form :model="articleForm" label-width="100px" style="max-width: 900px;">
        
        <el-form-item label="文章标题" prop="title">
          <el-input v-model="articleForm.title" placeholder="请输入文章标题" />
        </el-form-item>

        <el-form-item label="所属分类" prop="categoryId">
          <el-select v-model="articleForm.categoryId" placeholder="请选择文章分类" style="width: 100%;">
            <el-option 
              v-for="item in categoryList" 
              :key="item.id" 
              :label="item.c_name" 
              :value="item.id" 
            />
          </el-select>
        </el-form-item>

        <el-form-item label="文章摘要" prop="contentSummary">
          <el-input v-model="articleForm.contentSummary" type="textarea" :rows="3" placeholder="请输入摘要，不填则默认截取正文" />
        </el-form-item>

        <el-form-item label="文章正文" prop="content">
          <RichEditor v-model="articleForm.content" />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" :loading="loading" @click="handlePublish" style="padding: 10px 30px;">
            {{ isEditMode ? '保存修改' : '立即发布' }}
          </el-button>
        </el-form-item>

      </el-form>
    </el-card>
  </div>
</template>

<script>
import RichEditor from '@/components/Editor.vue'
import categoryApi from '@/api/category'
import { ElMessage } from 'element-plus'
import axios from '@/utils/axiosUtils' // 统一使用你封装好的 axios

export default {
  name: 'ArticlePublish',
  components: { RichEditor },
  data() {
    return {
      loading: false,
      isEditMode: false, // 标识当前是否为编辑模式
      articleId: null,   // 暂存正在编辑的文章ID
      categoryList: [], 
      articleForm: {
        title: '',
        categoryId: '',
        contentSummary: '',
        content: '' 
      }
    }
  },
  created() {
    this.loadCategories();
    // 判断路由中是否携带了 id 参数
    if (this.$route.query.id) {
      this.isEditMode = true;
      this.articleId = this.$route.query.id;
      this.loadArticleDetail(); // 如果带有 id，立刻发起数据回显请求
    }
  },
  methods: {
    // 1. 获取全部分类
    loadCategories() {
      categoryApi.getALL().then(res => {
        if (res && res.list) {
          this.categoryList = res.list;
        } else if (res && res.code === 200) {
          this.categoryList = res.data;
        }
      })
    },

    // 2. 加载文章详情（实现数据回显的核心）
    loadArticleDetail() {
      axios.get(`/getarticlebyid?id=${this.articleId}`).then(res => {
        if (res.code === 200 && res.data) {
          const dbData = res.data;
          this.articleForm = {
            title: dbData.title,
            categoryId: dbData.category_id, // 将数据库的 category_id 赋值给表单
            contentSummary: '', // 数据库没有摘要字段，留空即可
            content: dbData.content // HTML 富文本字符串重新赋给编辑器
          }
        } else {
          ElMessage.error(res.msg || '获取文章详情失败')
        }
      }).catch(err => {
        console.error("加载详情异常：", err);
      })
    },
    
    // 3. 点击发布/保存按钮
    handlePublish() {
      if (!this.articleForm.title.trim()) {
        ElMessage.warning('文章标题不能为空哦！');
        return;
      }
      if (!this.articleForm.categoryId) {
        ElMessage.warning('请选择文章分类！');
        return;
      }
      if (!this.articleForm.content.trim()) {
        ElMessage.warning('正文内容不能为空！');
        return;
      }
      
      this.loading = true;

      // === 编辑模式提交逻辑 ===
      if (this.isEditMode) {
        const updateData = {
          id: this.articleId, // 必须把文章 ID 传回去
          ...this.articleForm
        }
        axios.post('/updatearticle', updateData).then(res => {
          if (res.code === 200) {
            ElMessage.success('🎉 修改保存成功！');
            this.$router.push('/admin/article');
          } else {
            ElMessage.error('修改失败：' + (res.msg || '未知错误'));
          }
        }).finally(() => {
          this.loading = false;
        });

      // === 新增发布模式提交逻辑 ===
      } else {
        axios.post('/addarticle', this.articleForm).then(res => {
          if (res.code === 200) {
            ElMessage.success('🎉 文章发布成功！');
            this.$router.push('/admin/article');
          } else {
            ElMessage.error('发布失败：' + (res.msg || '未知错误'));
          }
        }).finally(() => {
          this.loading = false;
        });
      }
    }
  }
}
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>