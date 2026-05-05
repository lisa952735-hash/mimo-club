# Mimo Club - 新电脑环境配置与同步指南

本文档旨在帮助您在更换电脑后快速恢复项目开发环境。

## 1. 基础环境准备

在开始之前，请确保您的新电脑已安装：
- **Node.js**: 建议版本 18+
- **Git**: [下载地址](https://git-scm.com/downloads)
- **GitHub CLI (可选但推荐)**: 用于简化 GitHub 操作

## 2. 第一次拉取代码 (Clone)

打开终端 (Terminal)，运行以下命令：

```bash
# 克隆仓库
git clone https://github.com/lisa952735-hash/mimo-club.git

# 进入项目目录
cd mimo-club
```

## 3. 配置 Git 身份

```bash
git config --global user.name "qwqqliuxxx-cpu"
git config --global user.email "qwqqliuxxx@gmail.com"
```

## 4. 安装依赖并启动

```bash
# 安装项目依赖
npm install

# 启动开发服务器 (以小程序开发为例)
npm run dev:weapp
```

## 5. 日常同步命令

### 获取最新代码 (Pull)
```bash
git pull origin main
```

### 提交并上传代码 (Push)
```bash
# 添加更改
git add .

# 提交说明
git commit -m "描述您的更改"

# 推送
git push origin main
```

---
*祝您开发顺利！*
