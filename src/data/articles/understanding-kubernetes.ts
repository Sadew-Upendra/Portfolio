import { ArticleItem } from "@/types";

export const understandingKubernetes: ArticleItem = {
  slug: "understanding-kubernetes-beginners-guide",
  title: "Understanding Kubernetes: A Beginner's Guide to Container Orchestration",
  subtitle:
    "Exploring how Kubernetes manages containerized applications, from Pods and Deployments to Services.",
  excerpt:
    "Explore Kubernetes fundamentals, understand its core architecture, and learn how Pods, Deployments, and Services work together to manage containerized applications.",
  category: "DevOps & Cloud",
  tags: ["Kubernetes", "DevOps", "Docker", "Cloud Computing"],
  date: "2026-12",
  readingTime: "8 min read",
  coverImage: "/images/articles/kubernetes-cover.jpg",
  featured: true,
  blocks: [
    { type: "heading", level: 2, text: "Introduction" },
    {
      type: "paragraph",
      text: "Modern applications are becoming increasingly distributed, and containerization has become an essential part of modern software development. Technologies such as Docker make it easier to package applications and their dependencies into portable containers that can run consistently across different environments.",
    },
    {
      type: "paragraph",
      text: "However, as applications grow, managing multiple containers introduces new challenges. What happens when a container crashes? How do we scale an application when traffic increases? How can multiple instances of an application communicate with each other? This is where Kubernetes comes in.",
    },
    {
      type: "paragraph",
      text: "Kubernetes is an open-source container orchestration platform that helps automate the deployment, scaling, and management of containerized applications. In this article, we'll explore the fundamentals of Kubernetes, understand its core components, and walk through deploying a simple application.",
    },

    { type: "heading", level: 2, text: "1. What Is Kubernetes?" },
    {
      type: "paragraph",
      text: "Kubernetes (often abbreviated as K8s) is an open-source platform originally developed by Google and now maintained by the Cloud Native Computing Foundation (CNCF). Its primary purpose is to manage containerized applications across a cluster of machines.",
    },
    {
      type: "paragraph",
      text: "Instead of manually starting, stopping, and monitoring individual containers, Kubernetes continuously works to maintain the desired state of an application. If one of three web application instances stops working, Kubernetes detects the failure and spins up a replacement automatically.",
    },
    {
      type: "list",
      items: [
        "Automated deployment: Deploy applications consistently across a cluster of machines.",
        "Self-healing: Restart failed containers and replace unhealthy application instances.",
        "Scaling: Increase or decrease application replicas based on workload demand.",
        "Load balancing: Distribute network traffic evenly across application instances.",
        "Service discovery: Allow services to communicate using stable DNS names.",
        "Rolling updates: Roll out new versions gradually without full downtime.",
      ],
    },

    { type: "heading", level: 2, text: "2. Why Do We Need Kubernetes?" },
    {
      type: "paragraph",
      text: "Imagine you've packaged a web application into a Docker container. Initially, running it locally might be as simple as:",
    },
    {
      type: "code",
      language: "bash",
      code: "docker run -d -p 8080:80 nginx",
    },
    {
      type: "paragraph",
      text: "For a small single-instance service, Docker alone works great. But as traffic grows, manual container management hits clear limits:",
    },
    {
      type: "list",
      items: [
        "Running multiple container instances to handle concurrent traffic.",
        "Recovering automatically when a container crashes unexpectedly.",
        "Deploying new application versions with zero downtime.",
        "Scaling instances dynamically across multiple host machines.",
      ],
    },
    {
      type: "callout",
      title: "Docker vs. Kubernetes",
      text: "Docker packages and runs individual containers, while Kubernetes orchestrates and manages containerized workloads at scale. They solve complementary problems rather than replacing each other.",
    },

    { type: "heading", level: 2, text: "3. Understanding Kubernetes Architecture" },
    {
      type: "paragraph",
      text: "A Kubernetes cluster is divided into two primary layers: the Control Plane and Worker Nodes.",
    },
    { type: "heading", level: 3, text: "Control Plane" },
    {
      type: "paragraph",
      text: "The Control Plane manages the overall state of the cluster, receives instructions, makes scheduling decisions, and keeps the actual cluster state aligned with your desired configuration:",
    },
    {
      type: "list",
      items: [
        "API Server: The central communication gateway through which kubectl and internal components interact with the cluster.",
        "etcd: A distributed key-value store that persists all cluster configuration and state data.",
        "Scheduler: Selects the optimal worker node for newly created Pods based on resource availability and constraints.",
        "Controller Manager: Runs reconciliation loops that continuously monitor cluster state and trigger corrective actions.",
      ],
    },
    { type: "heading", level: 3, text: "Worker Nodes" },
    {
      type: "paragraph",
      text: "Worker Nodes are the machines where your containerized workloads actually execute:",
    },
    {
      type: "list",
      items: [
        "Kubelet: An agent running on each node that communicates with the Control Plane and ensures Pod containers are healthy.",
        "Container Runtime: Software responsible for pulling images and running containers (such as containerd or CRI-O).",
        "Kube-proxy: Maintains network rules on nodes to enable Service routing and cluster communication.",
      ],
    },

    { type: "heading", level: 2, text: "4. Core Kubernetes Concepts" },
    { type: "heading", level: 3, text: "4.1 Pods" },
    {
      type: "paragraph",
      text: "A Pod is the smallest deployable unit in Kubernetes, encapsulating one or more tightly coupled containers that share networking and storage. Pods are ephemeral—when a Pod fails, Kubernetes replaces it with a new Pod that receives a new IP address.",
    },
    { type: "heading", level: 3, text: "4.2 Deployments" },
    {
      type: "paragraph",
      text: "A Deployment declares the desired state for stateless applications and manages Pods through ReplicaSets—handling scaling, rolling updates, and instant rollbacks.",
    },
    { type: "heading", level: 3, text: "4.3 Services" },
    {
      type: "paragraph",
      text: "Because Pod IP addresses change whenever Pods restart, a Service provides a stable virtual IP and DNS endpoint in front of a dynamic group of Pods:",
    },
    {
      type: "list",
      items: [
        "ClusterIP: Exposes the Service internally inside the cluster (default).",
        "NodePort: Exposes the Service on a static port across each worker node.",
        "LoadBalancer: Provisions an external cloud load balancer to route outside traffic.",
      ],
    },
    { type: "heading", level: 3, text: "4.4 ConfigMaps and Secrets" },
    {
      type: "paragraph",
      text: "ConfigMaps decouple non-sensitive configuration from container images, while Secrets store sensitive credentials like tokens and passwords. In production, always pair Secrets with RBAC access controls and encryption at rest.",
    },

    { type: "heading", level: 2, text: "5. Deploying a Simple Application with Kubernetes" },
    {
      type: "paragraph",
      text: "Assuming you have a local cluster (like kind or Minikube) and kubectl configured, follow these steps to deploy Nginx.",
    },
    { type: "heading", level: 3, text: "Step 1: Create a Deployment" },
    {
      type: "code",
      language: "yaml",
      filename: "nginx-deployment.yaml",
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
        - name: nginx
          image: nginx:latest
          ports:
            - containerPort: 80`,
    },
    { type: "heading", level: 3, text: "Step 2: Apply & Verify the Deployment" },
    {
      type: "code",
      language: "bash",
      code: `kubectl apply -f nginx-deployment.yaml
kubectl get deployments
kubectl get pods`,
    },
    { type: "heading", level: 3, text: "Step 3: Expose the Application Using a Service" },
    {
      type: "code",
      language: "yaml",
      filename: "nginx-service.yaml",
      code: `apiVersion: v1
kind: Service
metadata:
  name: nginx-service
spec:
  type: ClusterIP
  selector:
    app: nginx
  ports:
    - port: 80
      targetPort: 80
      protocol: TCP`,
    },
    {
      type: "code",
      language: "bash",
      code: `kubectl apply -f nginx-service.yaml
kubectl port-forward service/nginx-service 8080:80`,
    },
    {
      type: "paragraph",
      text: "Opening http://localhost:8080 in your browser will now serve the Nginx welcome page through your Kubernetes Service.",
    },
    { type: "heading", level: 3, text: "Step 4: Scale & Clean Up" },
    {
      type: "code",
      language: "bash",
      code: `# Scale replicas from 3 to 5
kubectl scale deployment nginx-deployment --replicas=5
kubectl get pods

# Clean up resources
kubectl delete service nginx-service
kubectl delete deployment nginx-deployment`,
    },

    { type: "heading", level: 2, text: "6. Kubernetes in the Real World & Next Steps" },
    {
      type: "paragraph",
      text: "Beyond simple web servers, Kubernetes powers microservices, distributed AI/ML pipelines, and continuous delivery systems across managed platforms like AWS EKS, Azure AKS, and Google GKE.",
    },
    {
      type: "list",
      ordered: true,
      items: [
        "Kubernetes Networking & DNS: Understand Pod-to-Pod and Service networking.",
        "Persistent Volumes (PV & PVC): Manage stateful storage across Pod restarts.",
        "Ingress Controllers: Route external HTTP/HTTPS traffic with TLS termination.",
        "Helm Charts: Package and template complex Kubernetes manifests.",
        "Observability: Monitor clusters using Prometheus and Grafana.",
        "CI/CD Automation: Automate deployments via GitHub Actions or ArgoCD.",
      ],
    },
    {
      type: "callout",
      title: "Practice Locally",
      text: "Tools like kind (Kubernetes in Docker) and Minikube let you spin up multi-node clusters right on your laptop without incurring cloud costs.",
    },
  ],
  references: [
    {
      title: "Kubernetes Overview & Core Concepts",
      url: "https://kubernetes.io/docs/concepts/overview/",
      source: "Kubernetes Official Docs",
    },
    {
      title: "Learn Kubernetes Basics — Interactive Tutorials",
      url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
      source: "Kubernetes Tutorials",
    },
    {
      title: "kubectl Quick Reference",
      url: "https://kubernetes.io/docs/reference/kubectl/quick-reference/",
      source: "Kubernetes CLI Reference",
    },
  ],
};