import * as React from "react";
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Text,
  Tailwind,
} from "@react-email/components";

interface PasswordResetEmailProps {
  userEmail: string;
  resetUrl: string;
  expirationTime: string;
}

const PasswordResetEmail = ({
  userEmail,
  resetUrl,
  expirationTime,
}: PasswordResetEmailProps) => {
  return (
    <Html lang="en" dir="ltr">
      <Tailwind>
        <Head />
        <Preview>Reset your password - Action required</Preview>
        <Body className="bg-gray-100 font-sans py-[40px]">
          <Container className="bg-white rounded-[8px] px-[32px] py-[40px] mx-auto max-w-[600px]">
            {/* Header */}
            <Section className="text-center mb-[32px]">
              <Heading className="text-[28px] font-bold text-gray-900 m-0 mb-[8px]">
                Reset Your Password
              </Heading>
              <Text className="text-[16px] text-gray-600 m-0">
                We received a request to reset your password
              </Text>
            </Section>

            {/* Main Content */}
            <Section className="mb-[32px]">
              <Text className="text-[16px] text-gray-700 mb-[16px] m-0">
                Hello,
              </Text>
              <Text className="text-[16px] text-gray-700 mb-[16px] m-0">
                Someone requested a password reset for your account associated
                with <strong>{userEmail}</strong>. If this was you, click the
                button below to reset your password.
              </Text>
              <Text className="text-[16px] text-gray-700 mb-[24px] m-0">
                If you didn't request this, you can safely ignore this email.
                Your password will remain unchanged.
              </Text>
            </Section>

            {/* Reset Button */}
            <Section className="text-center mb-[32px]">
              <Button
                href={resetUrl}
                className="bg-blue-600 text-white px-[32px] py-[16px] rounded-[8px] text-[16px] font-semibold no-underline box-border inline-block"
              >
                Reset Password
              </Button>
            </Section>

            {/* Alternative Link */}
            <Section className="mb-[32px]">
              <Text className="text-[14px] text-gray-600 mb-[8px] m-0">
                If the button doesn't work, copy and paste this link into your
                browser:
              </Text>
              <Link
                href={resetUrl}
                className="text-blue-600 underline text-[14px] break-all"
              >
                {resetUrl}
              </Link>
            </Section>

            {/* Security Notice */}
            <Section className="bg-amber-50 border-l-4 border-amber-400 px-[16px] py-[16px] mb-[32px]">
              <Text className="text-[14px] text-amber-800 m-0 mb-[8px] font-semibold">
                Security Notice
              </Text>
              <Text className="text-[14px] text-amber-700 m-0">
                This link will expire in {expirationTime}. For your security,
                never share this link with anyone.
              </Text>
            </Section>

            {/* Footer */}
            <Section className="border-t border-gray-200 pt-[24px]">
              <Text className="text-[12px] text-gray-500 m-0 mb-[8px]">
                This email was sent to {userEmail}. If you have any questions,
                please contact our support team.
              </Text>
              <Text className="text-[12px] text-gray-500 m-0 mb-[16px]">
                <Link href="#" className="text-gray-500 underline">
                  Unsubscribe
                </Link>{" "}
                |
                <Link href="#" className="text-gray-500 underline ml-[8px]">
                  Privacy Policy
                </Link>
              </Text>
              <Text className="text-[12px] text-gray-500 m-0">
                © 2024 Your Company Name
                <br />
                123 Business Street, Suite 100
                <br />
                Business City, BC 12345
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default PasswordResetEmail;
