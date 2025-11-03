import { useState } from "react";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  Separator,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ScrollArea,
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
  Badge,
} from "@ctesibius/meccs-ui";
import { Code, Copy, MoreHorizontal, Mail, Phone, MapPin, Calendar, User, Building2 } from "lucide-react";
import { toast } from "sonner";

interface MockUser {
  id: string;
  name: string;
  email: string;
  role?: string;
  avatar: string;
  status?: "online" | "offline" | "away" | "busy";
}

// Mock user data with multiple image sources
const mockUsers: MockUser[] = [
  {
    id: "1",
    name: "Jhey Tompkins",
    email: "jhey@example.com",
    role: "Designer",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/32.jpg",
    status: "online",
  },
  {
    id: "2",
    name: "Kelly Chen",
    email: "kelly@example.com",
    role: "Developer",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/22.jpg",
    status: "away",
  },
  {
    id: "3",
    name: "Elias Rodriguez",
    email: "elias@example.com",
    role: "Product Manager",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/76.jpg",
    status: "busy",
  },
  {
    id: "4",
    name: "Drew Martinez",
    email: "drew@example.com",
    role: "Engineer",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/14.jpg",
    status: "offline",
  },
  {
    id: "5",
    name: "Maxine Park",
    email: "maxine@example.com",
    role: "Designer",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/36.jpg",
    status: "online",
  },
  {
    id: "6",
    name: "Matt Johnson",
    email: "matt@example.com",
    role: "Developer",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/93.jpg",
    status: "online",
  },
  {
    id: "7",
    name: "Vicky Anderson",
    email: "vicky@example.com",
    role: "Marketing",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/40.jpg",
    status: "away",
  },
  {
    id: "8",
    name: "Marcos Silva",
    email: "marcos@example.com",
    role: "Engineer",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/76.jpg",
    status: "online",
  },
  {
    id: "9",
    name: "Constance Wu",
    email: "constance@example.com",
    role: "Designer",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/64.jpg",
    status: "offline",
  },
  {
    id: "10",
    name: "Jill Thompson",
    email: "jill@example.com",
    role: "Product Manager",
    avatar: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/49.jpg",
    status: "online",
  },
];

// Helper to get initials
const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

// Status indicator component
const StatusIndicator = ({ status }: { status?: "online" | "offline" | "away" | "busy" }) => {
  if (!status) return null;

  const statusColors = {
    online: "bg-success border-success",
    offline: "bg-muted border-muted",
    away: "bg-warning border-warning",
    busy: "bg-destructive border-destructive",
  };

  return (
    <span
      className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background ${statusColors[status]}`}
    />
  );
};

export const AvatarShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  const openCodeModal = (title: string, code: string) => {
    setCurrentCodeModal({ title, code });
    setCodeModalOpen(true);
  };

  return (
    <div className="space-y-8">
      {/* Basic Variants */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-8">
          {/* Basic Avatar Sizes */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Basic Avatar Sizes</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  openCodeModal(
                    "Basic Avatar Sizes",
                    `import { Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

<Avatar className="h-6 w-6">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

<Avatar className="h-8 w-8">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

<Avatar className="h-10 w-10">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

<Avatar className="h-12 w-12">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

<Avatar className="h-16 w-16">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>`
                  )
                }
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <Avatar className="h-6 w-6">
                <AvatarImage src={mockUsers[0].avatar} alt={mockUsers[0].name} />
                <AvatarFallback className="text-xs">{getInitials(mockUsers[0].name)}</AvatarFallback>
              </Avatar>
              <Avatar className="h-8 w-8">
                <AvatarImage src={mockUsers[1].avatar} alt={mockUsers[1].name} />
                <AvatarFallback className="text-xs">{getInitials(mockUsers[1].name)}</AvatarFallback>
              </Avatar>
              <Avatar className="h-10 w-10">
                <AvatarImage src={mockUsers[2].avatar} alt={mockUsers[2].name} />
                <AvatarFallback>{getInitials(mockUsers[2].name)}</AvatarFallback>
              </Avatar>
              <Avatar className="h-12 w-12">
                <AvatarImage src={mockUsers[3].avatar} alt={mockUsers[3].name} />
                <AvatarFallback>{getInitials(mockUsers[3].name)}</AvatarFallback>
              </Avatar>
              <Avatar className="h-16 w-16">
                <AvatarImage src={mockUsers[4].avatar} alt={mockUsers[4].name} />
                <AvatarFallback className="text-lg">{getInitials(mockUsers[4].name)}</AvatarFallback>
              </Avatar>
            </div>
          </div>

          <Separator />

          {/* Avatar with Fallbacks */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Avatar with Fallbacks</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  openCodeModal(
                    "Avatar with Fallbacks",
                    `import { Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

{/* With image */}
<Avatar>
  <AvatarImage src="/avatar.jpg" alt="User" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

{/* Without image - shows fallback */}
<Avatar>
  <AvatarImage src="/invalid.jpg" alt="User" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

{/* Fallback only */}
<Avatar>
  <AvatarFallback>SM</AvatarFallback>
</Avatar>`
                  )
                }
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <Avatar>
                <AvatarImage src={mockUsers[0].avatar} alt={mockUsers[0].name} />
                <AvatarFallback>{getInitials(mockUsers[0].name)}</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage src="/invalid-path.jpg" alt="Invalid" />
                <AvatarFallback>{getInitials(mockUsers[1].name)}</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>{getInitials(mockUsers[2].name)}</AvatarFallback>
              </Avatar>
            </div>
          </div>

          <Separator />

          {/* Avatar Borders */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Avatar Borders</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  openCodeModal(
                    "Avatar Borders",
                    `import { Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

{/* No border */}
<Avatar className="border-0">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

{/* Default border */}
<Avatar className="border-2 border-border">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

{/* Primary border */}
<Avatar className="border-2 border-primary">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>

{/* Thick border */}
<Avatar className="border-4 border-primary">
  <AvatarImage src="/avatar.jpg" />
  <AvatarFallback>JD</AvatarFallback>
</Avatar>`
                  )
                }
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <Avatar className="border-0">
                <AvatarImage src={mockUsers[0].avatar} alt={mockUsers[0].name} />
                <AvatarFallback>{getInitials(mockUsers[0].name)}</AvatarFallback>
              </Avatar>
              <Avatar className="border-2 border-border">
                <AvatarImage src={mockUsers[1].avatar} alt={mockUsers[1].name} />
                <AvatarFallback>{getInitials(mockUsers[1].name)}</AvatarFallback>
              </Avatar>
              <Avatar className="border-2 border-primary">
                <AvatarImage src={mockUsers[2].avatar} alt={mockUsers[2].name} />
                <AvatarFallback>{getInitials(mockUsers[2].name)}</AvatarFallback>
              </Avatar>
              <Avatar className="border-4 border-primary">
                <AvatarImage src={mockUsers[3].avatar} alt={mockUsers[3].name} />
                <AvatarFallback>{getInitials(mockUsers[3].name)}</AvatarFallback>
              </Avatar>
            </div>
          </div>

          <Separator />

          {/* Avatar Status Indicators */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Status Indicators</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  openCodeModal(
                    "Status Indicators",
                    `import { Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

<div className="relative inline-block">
  <Avatar>
    <AvatarImage src="/avatar.jpg" />
    <AvatarFallback>JD</AvatarFallback>
  </Avatar>
  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-success" />
</div>

{/* Status options: online, offline, away, busy */}
{/* Use bg-success, bg-muted, bg-warning, bg-destructive */}`
                  )
                }
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              {(["online", "away", "busy", "offline"] as const).map((status, idx) => (
                <div key={status} className="relative inline-block">
                  <Avatar>
                    <AvatarImage src={mockUsers[idx].avatar} alt={mockUsers[idx].name} />
                    <AvatarFallback>{getInitials(mockUsers[idx].name)}</AvatarFallback>
                  </Avatar>
                  <StatusIndicator status={status} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" variant="glow" className="bg-primary h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* Stacked Avatars (Horizontal) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Stacked Avatars (Horizontal)</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  openCodeModal(
                    "Stacked Avatars (Horizontal)",
                    `import { Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

<div className="flex -space-x-2">
  <Avatar className="border-2 border-background">
    <AvatarImage src="/avatar1.jpg" />
    <AvatarFallback>JD</AvatarFallback>
  </Avatar>
  <Avatar className="border-2 border-background">
    <AvatarImage src="/avatar2.jpg" />
    <AvatarFallback>SM</AvatarFallback>
  </Avatar>
  <Avatar className="border-2 border-background">
    <AvatarImage src="/avatar3.jpg" />
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
</div>`
                  )
                }
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex -space-x-2">
              {mockUsers.slice(0, 5).map((user) => (
                <Avatar key={user.id} className="border-2 border-background">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>

          <Separator />

          {/* Stacked Avatars (Vertical) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Stacked Avatars (Vertical)</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  openCodeModal(
                    "Stacked Avatars (Vertical)",
                    `import { Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

<div className="flex flex-col -space-y-2">
  <Avatar className="border-2 border-background">
    <AvatarImage src="/avatar1.jpg" />
    <AvatarFallback>JD</AvatarFallback>
  </Avatar>
  <Avatar className="border-2 border-background">
    <AvatarImage src="/avatar2.jpg" />
    <AvatarFallback>SM</AvatarFallback>
  </Avatar>
</div>`
                  )
                }
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col -space-y-2">
              {mockUsers.slice(0, 4).map((user) => (
                <Avatar key={user.id} className="border-2 border-background">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>

          <Separator />

          {/* Overlapping Avatars with Masking */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Overlapping Avatars with Masking</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  openCodeModal(
                    "Overlapping Avatars with Masking",
                    `/* Requires custom CSS for masking effect */
<style>
  .avatar-overlap-container {
    display: flex;
    align-items: center;
    gap: -10px;
  }
  .avatar-overlap-item:not(:first-child) .avatar-holder {
    --circle: 20px;
    --rad-x: calc(var(--circle) - 40px);
    mask-image: radial-gradient(
      var(--circle) var(--circle) at var(--rad-x, 0) 50%,
      transparent calc(var(--circle) - 0.5px),
      #fff var(--circle)
    );
    mask-size: 100% 100%;
  }
</style>

<div className="avatar-overlap-container">
  {users.map((user, idx) => (
    <div key={user.id} className="avatar-overlap-item" style={{ marginLeft: idx > 0 ? '-10px' : 0 }}>
      <div className="avatar-holder">
        <Avatar className="border-2 border-background">
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.initials}</AvatarFallback>
        </Avatar>
      </div>
    </div>
  ))}
</div>`
                  )
                }
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex items-center" style={{ gap: '-10px' }}>
              {mockUsers.slice(0, 5).map((user, idx) => (
                <div
                  key={user.id}
                  className="relative"
                  style={{ marginLeft: idx > 0 ? '-10px' : 0, zIndex: 5 - idx }}
                >
                  <Avatar className="border-2 border-background">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Avatar Groups with Count */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Avatar Groups with Count</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  openCodeModal(
                    "Avatar Groups with Count",
                    `import { Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

<div className="flex -space-x-2">
  {avatars.slice(0, 3).map((avatar) => (
    <Avatar key={avatar.id} className="border-2 border-background">
      <AvatarImage src={avatar.src} />
      <AvatarFallback>{avatar.initials}</AvatarFallback>
    </Avatar>
  ))}
  <Avatar className="border-2 border-background bg-muted">
    <AvatarFallback>+{remaining}</AvatarFallback>
  </Avatar>
</div>`
                  )
                }
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex -space-x-2">
              {mockUsers.slice(0, 3).map((user) => (
                <Avatar key={user.id} className="border-2 border-background">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                </Avatar>
              ))}
              <Avatar className="border-2 border-background bg-muted">
                <AvatarFallback>+{mockUsers.length - 3}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Cards Section */}
      <Separator variant="glow" className="bg-primary" />

      <div className="space-y-8">
        <h2 className="text-2xl font-bold">Modern Profile Cards</h2>

        {/* Compact Profile Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Compact Profile Card</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Compact Profile Card",
                  `import { Card, CardContent, Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

<Card>
  <CardContent className="p-4">
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="/avatar.jpg" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="font-medium truncate">John Doe</p>
        <p className="text-sm text-muted-foreground truncate">john@example.com</p>
      </div>
    </div>
  </CardContent>
</Card>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockUsers.slice(0, 3).map((user) => (
              <Card key={user.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar>
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      {user.status && <StatusIndicator status={user.status} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{user.name}</p>
                      <p className="text-sm text-muted-foreground truncate">{user.email}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* Detailed Profile Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Detailed Profile Card</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Detailed Profile Card",
                  `import { Card, CardHeader, CardTitle, CardContent, Avatar, AvatarImage, AvatarFallback, Badge } from "@ctesibius/meccs-ui";

<Card>
  <CardHeader>
    <div className="flex items-start gap-4">
      <Avatar className="h-16 w-16">
        <AvatarImage src="/avatar.jpg" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <CardTitle>John Doe</CardTitle>
        <CardDescription>Product Designer</CardDescription>
      </div>
      <Badge>Active</Badge>
    </div>
  </CardHeader>
  <CardContent>
    <p className="text-sm text-muted-foreground">john@example.com</p>
  </CardContent>
</Card>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockUsers.slice(0, 2).map((user) => (
              <Card key={user.id}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      {user.status && <StatusIndicator status={user.status} />}
                    </div>
                    <div className="flex-1">
                      <CardTitle>{user.name}</CardTitle>
                      <CardDescription>{user.role}</CardDescription>
                    </div>
                    <Badge variant={user.status === "online" ? "default" : "secondary"}>
                      {user.status || "offline"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* Horizontal Profile Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Horizontal Profile Card</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Horizontal Profile Card",
                  `import { Card, CardContent, Avatar, AvatarImage, AvatarFallback } from "@ctesibius/meccs-ui";

<Card>
  <CardContent className="p-4">
    <div className="flex items-center gap-4">
      <Avatar className="h-12 w-12">
        <AvatarImage src="/avatar.jpg" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <h4 className="font-semibold">John Doe</h4>
        <p className="text-sm text-muted-foreground">Product Designer</p>
      </div>
    </div>
  </CardContent>
</Card>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockUsers.slice(0, 2).map((user) => (
              <Card key={user.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      {user.status && <StatusIndicator status={user.status} />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{user.name}</h4>
                      <p className="text-sm text-muted-foreground">{user.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* Profile Cards with Actions */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Profile Card with Actions</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Profile Card with Actions",
                  `import { Card, CardHeader, CardTitle, CardContent, CardFooter, Avatar, AvatarImage, AvatarFallback, Button } from "@ctesibius/meccs-ui";

<Card>
  <CardHeader>
    <div className="flex items-center gap-4">
      <Avatar className="h-12 w-12">
        <AvatarImage src="/avatar.jpg" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <CardTitle>John Doe</CardTitle>
        <CardDescription>Product Designer</CardDescription>
      </div>
    </div>
  </CardHeader>
  <CardContent>
    <p className="text-sm">{user.bio}</p>
  </CardContent>
  <CardFooter className="gap-2">
    <Button size="sm">Follow</Button>
    <Button size="sm" variant="outline">Message</Button>
  </CardFooter>
</Card>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockUsers.slice(0, 2).map((user) => (
              <Card key={user.id}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      {user.status && <StatusIndicator status={user.status} />}
                    </div>
                    <div className="flex-1">
                      <CardTitle>{user.name}</CardTitle>
                      <CardDescription>{user.role}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {user.email} • Active member since 2024
                  </p>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button size="sm">Follow</Button>
                  <Button size="sm" variant="outline">Message</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Advanced Patterns Section */}
      <Separator variant="glow" className="bg-primary" />

      <div className="space-y-8">
        <h2 className="text-2xl font-bold">Advanced Patterns</h2>

        {/* Avatar List with Tooltips */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Avatar List with Tooltips</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Avatar List with Tooltips",
                  `import { Avatar, AvatarImage, AvatarFallback, Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@ctesibius/meccs-ui";

<TooltipProvider>
  <div className="flex gap-2">
    {users.map((user) => (
      <Tooltip key={user.id}>
        <TooltipTrigger asChild>
          <Avatar className="cursor-pointer">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.initials}</AvatarFallback>
          </Avatar>
        </TooltipTrigger>
        <TooltipContent>
          <p>{user.name}</p>
          <p className="text-xs">{user.email}</p>
        </TooltipContent>
      </Tooltip>
    ))}
  </div>
</TooltipProvider>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <TooltipProvider>
            <div className="flex gap-2 flex-wrap">
              {mockUsers.slice(0, 8).map((user) => (
                <Tooltip key={user.id} delayDuration={300}>
                  <TooltipTrigger asChild>
                    <div className="relative inline-block cursor-pointer" tabIndex={0}>
                      <Avatar>
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      {user.status && <StatusIndicator status={user.status} />}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                    {user.role && <p className="text-xs text-muted-foreground">{user.role}</p>}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </div>

        <Separator />

        {/* Avatar Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Avatar Grid</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Avatar Grid",
                  `import { Avatar, AvatarImage, AvatarFallback, Card, CardContent } from "@ctesibius/meccs-ui";

<div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
  {users.map((user) => (
    <Card key={user.id} className="p-2">
      <CardContent className="flex flex-col items-center gap-2 p-2">
        <Avatar>
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.initials}</AvatarFallback>
        </Avatar>
        <p className="text-xs text-center truncate w-full">{user.name}</p>
      </CardContent>
    </Card>
  ))}
</div>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {mockUsers.map((user) => (
              <Card key={user.id} className="p-2">
                <CardContent className="flex flex-col items-center gap-2 p-2">
                  <div className="relative">
                    <Avatar>
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                    {user.status && <StatusIndicator status={user.status} />}
                  </div>
                  <p className="text-xs text-center truncate w-full">{user.name.split(" ")[0]}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* Interactive Overlapping with Hover */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Interactive Overlapping with Hover</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Interactive Overlapping with Hover",
                  `import { Avatar, AvatarImage, AvatarFallback, Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "@ctesibius/meccs-ui";

<TooltipProvider>
  <div className="flex items-center -space-x-2 group">
    {users.slice(0, 4).map((user, idx) => (
      <Tooltip key={user.id}>
        <TooltipTrigger asChild>
          <div
            className="relative transition-transform hover:scale-110 hover:z-10"
            style={{ marginLeft: idx > 0 ? '-8px' : 0 }}
          >
            <Avatar className="border-2 border-background cursor-pointer">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.initials}</AvatarFallback>
            </Avatar>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p>{user.name}</p>
        </TooltipContent>
      </Tooltip>
    ))}
  </div>
</TooltipProvider>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <TooltipProvider>
            <div className="flex items-center -space-x-2">
              {mockUsers.slice(0, 5).map((user, idx) => (
                <Tooltip key={user.id} delayDuration={300}>
                  <TooltipTrigger asChild>
                    <div
                      className="relative inline-block transition-transform hover:scale-110 hover:z-20 cursor-pointer"
                      style={{
                        marginLeft: idx > 0 ? '-8px' : 0,
                        zIndex: 10 - idx,
                      }}
                      tabIndex={0}
                    >
                      <Avatar className="border-2 border-background pointer-events-none">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      {user.status && <StatusIndicator status={user.status} />}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.role}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </div>
      </div>

      {/* Code Dialog */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto">
          {currentCodeModal && (
            <>
              <DialogHeader>
                <DialogTitle>{currentCodeModal.title}</DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <div className="rounded-lg border border-border overflow-hidden">
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-6 right-6 z-10"
                    onClick={() => {
                      navigator.clipboard.writeText(currentCodeModal.code);
                      toast.success("Code copied to clipboard!");
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <ScrollArea className="h-[60vh]">
                    <pre className="bg-muted p-4 text-sm">
                      <code>{currentCodeModal.code}</code>
                    </pre>
                  </ScrollArea>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

